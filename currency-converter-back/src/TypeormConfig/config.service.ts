import { TypeOrmModuleOptions } from '@nestjs/typeorm';
import { config } from 'dotenv';
import { join } from 'path';
import { existsSync } from 'fs';

// Učitaj .env fajl
config();

export class ConfigService {
  constructor(private env: { [k: string]: string | undefined }) {}

  // Vrati vrednost promenljive ili baci grešku ako je nema
  private getValue(key: string, throwOnMissing = true): string {
    const value = this.env[key];
    console.log(this.env['NODE']);
    if (!value && throwOnMissing) {
      throw new Error(`Config error - missing env.${key}`);
    }
    return value as string;
  }

  // Proveri da li postoje sve potrebne promenljive
  public ensureValues(keys: string[]) {
    keys.forEach((k) => this.getValue(k, true));
    return this;
  }

  // Vrati vrednost promenljive
  public get(key: string): string {
    return this.getValue(key, true);
  }

  // Vrati broj (npr. za port)
  public getNumber(key: string): number {
    return Number(this.getValue(key, true));
  }

  // Da li smo u produkciji
  public isProduction() {
    return this.getValue('MODE', false) === 'production';
  }

  // TypeORM konfiguracija
  public getTypeOrmConfig(): TypeOrmModuleOptions {
    return {
      type: 'postgres',
      host: this.get('POSTGRES_HOST'),
      port: this.getNumber('POSTGRES_PORT'),
      username: this.get('POSTGRES_USER'),
      password: this.get('POSTGRES_PASSWORD'),
      database: this.get('POSTGRES_DB'),
      autoLoadEntities: true,
      synchronize: false, // True ako je dev, false ako ima migracije i prod...
      logging: !this.isProduction(),
      entities: [join(__dirname, '/../**/*.entity{.ts,.js}')],
      migrationsTableName: 'migration',
      migrations: [__dirname + '/migrations/*{.ts,.js}'],
      ssl: this.isProduction(),
    };
  }
}

// Kreiraj instancu ConfigService
const configService = new ConfigService(process.env).ensureValues([
  'POSTGRES_HOST',
  'POSTGRES_PORT',
  'POSTGRES_USER',
  'POSTGRES_PASSWORD',
  'POSTGRES_DB',
]);

export { configService };