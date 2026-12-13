import type { Auth } from '@verdaccio/auth';
import { createAnonymousRemoteUser } from '@verdaccio/config';
import { type $RequestExtend, getRequestOptions } from '@verdaccio/middleware';
import { getLocalRegistryTarballUri } from '@verdaccio/tarball';
import type { Config, Version } from '@verdaccio/types';

import { formatAuthor, generateGravatarUrl } from '../author-utils';
import { hasLogin } from '../web-utils';

type ListedPackage = Pick<Version, 'name'> &
  Partial<Pick<Version, 'author'>> & { dist?: { tarball: string } };

export function packageList(req: $RequestExtend, auth: Auth, config: Config) {
  const user = hasLogin(config) ? req.remote_user : createAnonymousRemoteUser();
  const options = getRequestOptions(req);

  function canAccess(packageName: string): Promise<boolean> {
    return new Promise((resolve) => {
      auth.allow_access({ packageName }, user, (err, allowed) => resolve(!err && !!allowed));
    });
  }

  function format<T extends ListedPackage>(pkg: T, origin?: string) {
    const author = formatAuthor(pkg.author);
    if (config.web) {
      author.avatar = generateGravatarUrl(author.email, config.web.gravatar);
    }
    const result = { ...pkg, author, ...(origin ? { origin } : {}) };
    // A summary can be shared by requests with different registry hosts.
    if (pkg.dist?.tarball != null) {
      result.dist = {
        ...pkg.dist,
        tarball: getLocalRegistryTarballUri(pkg.dist.tarball, pkg.name, options, config.url_prefix),
      };
    }
    return result;
  }

  return { canAccess, format };
}
