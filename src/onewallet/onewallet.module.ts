import { Module } from '@nestjs/common';
import { OnewalletController } from './onewallet.controller';
import { mCashPromotionsController } from './mCashPromotions.controller';
import { mCashMobileController } from './mCashMobile.controller';

@Module({
  controllers: [
    OnewalletController,
    mCashPromotionsController,
    mCashMobileController,
  ],
})
export class OnewalletModule {}
