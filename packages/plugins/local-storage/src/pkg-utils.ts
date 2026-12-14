import { objectUtils } from '@verdaccio/core';
import type { Logger, StorageList } from '@verdaccio/types';

import { readFilePromise } from './fs';

export type LocalStorage = {
  list: any;
  secret: string;
};

export async function loadPrivatePackages(path: string, logger: Logger): Promise<LocalStorage> {
  const list: StorageList = [];
  const emptyDatabase = { list, secret: '' };
  const data = await readFilePromise(path);
  if (data == null) {
    // readFilePromise is platform specific, FreeBSD might return null
    return emptyDatabase;
  }

  let db;
  try {
    db = JSON.parse(data);
  } catch (err: any) {
    logger.error(
      {
        err,
        path,
      },
      `Package database file corrupted (invalid JSON) @{err.message}, please check the error printed below.File Path: @{path}`
    );
    throw Error('Package database file corrupted (invalid JSON)');
  }

  if (objectUtils.isEmptyObject(db)) {
    return emptyDatabase;
  }

  return db;
}
