import { v4 as createId } from 'uuid';

// Define a more specific type for the properties of the AnalyticEvent
export type AnalyticEventProperties<
  T extends Record<string, any> = Record<string, any>,
> = T;

export class AnalyticEvent<
  TProperties extends Record<string, any> = Record<string, any>,
> {
  private readonly _id: string;

  constructor(
    private _name: string,
    private _properties: AnalyticEventProperties<TProperties>,
    argId?: string
  ) {
    this._id = argId ?? createId();
  }

  public get id(): string {
    return this._id;
  }

  public get name(): string {
    return this._name;
  }

  public get properties(): AnalyticEventProperties<TProperties> {
    return this._properties;
  }

  withProperties(properties: Partial<AnalyticEventProperties<TProperties>>) {
    const newProperties: AnalyticEventProperties<TProperties> = {
      ...this._properties,
      ...properties,
    };
    return new AnalyticEvent<TProperties>(this._name, newProperties, this._id);
  }

  extractProperties<TKeys extends keyof TProperties>(properties: TKeys[]) {
    const newProperties: Partial<AnalyticEventProperties<TProperties>> =
      properties.reduce(
        (
          prev: Partial<AnalyticEventProperties<TProperties>>,
          current: TKeys
        ) => {
          if (
            this._properties[current] !== null &&
            this._properties[current] !== undefined &&
            this._properties[current] !== ''
          ) {
            prev[current] = this._properties[current];
          }
          return prev;
        },
        {}
      );

    return new AnalyticEvent<Record<TKeys, TProperties[TKeys]>>(
      this._name,
      newProperties as AnalyticEventProperties<TProperties>,
      this._id
    );
  }

  appendKey<TAppendKey extends string, TKeys extends keyof TProperties>(
    key: TAppendKey
  ) {
    type NewKeys = `${TKeys & string}${TAppendKey}`;

    const newProperties = Object.entries(this._properties).reduce(
      (acc, [propKey, propValue]) => {
        acc[`${propKey}${key}` as NewKeys] = propValue as TProperties[TKeys]; // Assign and ensure type safety
        return acc;
      },
      {} as {
        [K in NewKeys]: TProperties[TKeys];
      }
    );

    return new AnalyticEvent<Record<NewKeys, TProperties[TKeys]>>(
      this._name,
      newProperties,
      this._id
    );
  }

  match<T extends AnalyticEvent>(
    ...cases: Array<{
      event: T;
      callback: (ev: T) => void;
    }>
  ): void {
    for (const { event, callback } of cases) {
      if (this.id === event.id) {
        callback(this as unknown as T);
        return; // Match found, exit the loop
      }
    }
  }
}
