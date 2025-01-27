import { ServiceUnavailableException, ValidationError } from '@nestjs/common';
import { ApiProperty } from '@nestjs/swagger';
import { plainToInstance } from 'class-transformer';
import {
  IsEmail,
  IsEnum,
  IsNotEmpty,
  IsNumber,
  IsString,
  validateSync,
} from 'class-validator';

export enum Environment {
  Development = 'development',
  Production = 'production',
  Staging = 'staging',
}

export class EnvVariablesDto {
  @IsNotEmpty()
  @IsString()
  @ApiProperty()
  @IsEmail({}, { message: 'Validation.INVALID_EMAIL' })
  EMAIL_FROM: string;

  @IsEnum(Environment)
  @IsNotEmpty()
  @ApiProperty({ enum: Environment, example: Environment.Development })
  NODE_ENV: Environment;

  @IsNotEmpty()
  APP_URL: string;

  @IsNumber()
  @ApiProperty()
  PORT: number;

  @IsNotEmpty()
  CREDENTIALS: boolean;

  @IsNotEmpty()
  ORIGIN: string;

  @IsNotEmpty()
  FORGET_PASSWORD_TOKEN_EXPIRATION: string;

  @IsNotEmpty()
  ACCESS_TOKEN_EXPIRATION: string;

  @IsNotEmpty()
  SECRET_KEY: string;

  @IsNotEmpty()
  DB_URL: string;

  @IsNotEmpty()
  AWS_REGION: string;

  @IsNotEmpty()
  AWS_S3_ACCESS_KEY: string;

  @IsNotEmpty()
  AWS_S3_KEY_SECRET: string;

  @IsNotEmpty()
  REACT_APP_URL: string;

  @IsNotEmpty()
  AWS_S3_BUCKET: string;

  @IsNotEmpty()
  AWS_S3_PUBLIC_URL: string;

  @IsNotEmpty()
  LOG_FORMAT: string;

  @IsNotEmpty()
  LOG_DIR: string;

  @IsNotEmpty()
  AWS_S3_PRODUCT_IMAGE_FOLDER: string;
}

export function validate(config: Record<string, unknown>) {
  const validatedConfig = plainToInstance(EnvVariablesDto, config, {
    enableImplicitConversion: true,
  });

  const errors: ValidationError[] = ([] = validateSync(validatedConfig, {
    skipMissingProperties: false,
  }));
  if (errors.length > 0) {
    throw new ServiceUnavailableException(
      errors[0]['constraints'][Object.keys(errors[0]['constraints'])[0]],
    );
  }
  return validatedConfig;
}
