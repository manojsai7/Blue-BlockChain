import { Module } from '@nestjs/common';
import { Web3Storage } from 'web3.storage';

export const IPFS_CLIENT = 'IPFS_CLIENT';

@Module({
  providers: [
    {
      provide: IPFS_CLIENT,
      useFactory: () => new Web3Storage({ token: process.env.WEB3_STORAGE_TOKEN || '' }),
    },
  ],
  exports: [IPFS_CLIENT],
})
export class IpfsModule {}
