import chalk from 'chalk';
import { Command } from './command.interface.js';
import { TSVFileReader } from '../../shared/libs/file-reader/index.js';
import { ConsoleLogger, Logger } from '../../shared/libs/logger/index.js';
import { DatabaseClient, MongoDatabaseClient } from '../../shared/libs/database-client/index.js';
import { DefaultUserService, UserModel, UserService } from '../../shared/modules/user/index.js';
import { DefaultOfferService, OfferModel, OfferService } from '../../shared/modules/offer/index.js';
import { CommentModel } from '../../shared/modules/comment/index.js';
import { Offer } from '../../shared/types/index.js';
import { getErrorMessage, getMongoURI } from '../../shared/helpers/index.js';

// В TSV нет паролей. Импортированные пользователи получают этот пароль (в базе — только его хеш)
const DEFAULT_USER_PASSWORD = '123456';

const USAGE = '--import <path> <login> <password> <host> <port> <dbname> <salt>';

export class ImportCommand implements Command {
  private readonly logger: Logger;
  private readonly databaseClient: DatabaseClient;
  private readonly userService: UserService;
  private readonly offerService: OfferService;
  private salt = '';

  constructor() {
    // Методы передаются как обработчики событий, поэтому привязываем this
    this.onImportedOffer = this.onImportedOffer.bind(this);
    this.onCompleteImport = this.onCompleteImport.bind(this);

    // В CLI нет DI-контейнера: зависимости создаём вручную, классы те же, что в REST
    this.logger = new ConsoleLogger();
    this.databaseClient = new MongoDatabaseClient(this.logger);
    this.userService = new DefaultUserService(this.logger, UserModel);
    this.offerService = new DefaultOfferService(this.logger, OfferModel, CommentModel, UserModel);
  }

  public getName(): string {
    return '--import';
  }

  private async saveOffer(offer: Offer): Promise<void> {
    const author = await this.userService.findOrCreate({
      ...offer.author,
      password: DEFAULT_USER_PASSWORD,
    }, this.salt);

    await this.offerService.create({
      title: offer.title,
      description: offer.description,
      postDate: offer.postDate,
      city: offer.city,
      previewImage: offer.previewImage,
      images: offer.images,
      isPremium: offer.isPremium,
      rating: offer.rating,
      type: offer.type,
      bedrooms: offer.bedrooms,
      maxAdults: offer.maxAdults,
      price: offer.price,
      goods: offer.goods,
      authorId: author.id,
      location: offer.location,
    });
  }

  private async onImportedOffer(offer: Offer, resolve: () => void, reject: (error: unknown) => void): Promise<void> {
    try {
      await this.saveOffer(offer);
      resolve();
    } catch (error: unknown) {
      reject(error);
    }
  }

  private onCompleteImport(count: number): void {
    console.info(chalk.green(`Импортировано предложений: ${count}`));
  }

  public async execute(...parameters: string[]): Promise<void> {
    const [filename, login, password, host, port, dbname, salt] = parameters;

    if (!filename || !login || !password || !host || !port || !dbname || !salt) {
      console.error(chalk.red(`Недостаточно аргументов. Использование: ${USAGE}`));
      return;
    }

    this.salt = salt;
    const uri = getMongoURI(login, password, host, port, dbname);

    const fileReader = new TSVFileReader(filename.trim());
    fileReader.on('line', this.onImportedOffer);
    fileReader.on('end', this.onCompleteImport);

    try {
      await this.databaseClient.connect(uri);
      await fileReader.read();
    } catch (error: unknown) {
      console.error(chalk.red(`Can't import data from file: ${filename}`));
      console.error(chalk.red(`Details: ${getErrorMessage(error)}`));
    } finally {
      if (this.databaseClient.isConnectedToDatabase()) {
        await this.databaseClient.disconnect();
      }
    }
  }
}
