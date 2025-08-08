import {
  registerDecorator,
  ValidationOptions,
  ValidationArguments,
} from 'class-validator';
import { FileUpload } from 'graphql-upload';

export function isNotEmptyFile(validationOptions?: ValidationOptions) {
  return function (object: object, propertyName: string) {
    registerDecorator({
      name: 'isNotEmptyFile',
      target: object.constructor,
      propertyName: propertyName,
      options: validationOptions,
      validator: {
        async validate(value: FileUpload, args: ValidationArguments) {
          if (!value) return false;

          const stream = value.createReadStream();
          let fileSize = 0;

          for await (const chunk of stream) {
            fileSize += chunk.length;
          }

          return fileSize > 0;
        },
        defaultMessage(args: ValidationArguments) {
          return `${args.property} is empty or missing.`;
        },
      },
    });
  };
}
