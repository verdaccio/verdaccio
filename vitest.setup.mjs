import net from 'node:net';
import nock from 'nock';

nock.disableNetConnect();
nock.enableNetConnect((host) => host.startsWith('127.0.0.1') || host.startsWith('localhost'));

// supertest listens without a host, which binds every interface; keep test servers on loopback.
// `listen(port, host)` resolves the host asynchronously and supertest reads the port right away.
const listen2 = net.Server.prototype._listen2;
if (typeof listen2 === 'function') {
  net.Server.prototype._listen2 = function (address, port, addressType, ...rest) {
    return address === null && typeof port === 'number' && port >= 0
      ? listen2.call(this, '127.0.0.1', port, 4, ...rest)
      : listen2.call(this, address, port, addressType, ...rest);
  };
}
