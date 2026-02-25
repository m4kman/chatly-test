import type { Model } from '@repo/types/remote-config';

import type { ModelInfoMap } from './chat-config-context.types';

export class ModelMap {
  private map: ModelInfoMap;

  private defaultModel!: Model;

  constructor(models: Model[]) {
    this.map = models.reduce<ModelInfoMap>((acc, model) => {
      acc[model.name.toLowerCase()] = model;
      return acc;
    }, {});

    this.setDefaultModel();
  }

  addModel(model: Model) {
    this.map[model.name.toLowerCase()] = model;
    this.setDefaultModel();
  }

  getModelByName(modelName: string) {
    return this.map[modelName.toLowerCase()] ?? this.defaultModel;
  }

  getModelByKey(key: string) {
    return (
      Object.values(this.map).find((model) => model.model === key) ??
      this.defaultModel
    );
  }

  getDefaultModel(): Model {
    return this.defaultModel;
  }

  getModelByGuestUserKey(guestUserKey: string) {
    return (
      Object.values(this.map).find(
        (model) => model.guestUserKey === guestUserKey
      ) ?? this.defaultModel
    );
  }

  getModelByFreeUserKey(freeUserKey: string) {
    return (
      Object.values(this.map).find(
        (model) => model.freeUserKey === freeUserKey
      ) ?? this.defaultModel
    );
  }

  getModelByUtmParam(utmParam: string) {
    return (
      Object.values(this.map).find((model) => model.utmParam === utmParam) ??
      this.defaultModel
    );
  }

  private setDefaultModel() {
    const models = Object.values(this.map);
    this.defaultModel = models.find((model) => model.default) ?? models[0];
  }
}
