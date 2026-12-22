import { Controller, Headers, Param, Get } from '@nestjs/common';

@Controller('mCashPromotions')
export class mCashPromotionsController {
  constructor() {}

  @Get('utilitytyperes/:utility_type_code')
  balance(
    @Param('utility_type_code') utilityTypeCode: string,
    @Headers('authcode') authcode: string,
  ) {
    console.log('mCashPromotions utilityTypeCode :>> ', utilityTypeCode);
    // console.log('mCashPromotions authcode :>> ', authcode);

    // if (authcode !== 'CXQmTJ92om2iQyzlnKTGL0yuFsKjkdcA') {
    //   return {
    //     resultCode: 1004,
    //     resultDescription: 'Unauthorized',
    //   };
    // }

    if (utilityTypeCode !== '1') {
      console.log('unsupported utility type' + utilityTypeCode);

      return {
        resultCode: 1007,
        resultDescription: 'unsupported utility type',
      };
    }

    const res = [
      {
        id: '1001',
        utilityDisplayName: 'Ask Cable Vision',
        utilityTrxnCode: 'UTMOB0011',
        imageFileName: 'AskCableLogo',
      },
      {
        id: '1002',
        utilityDisplayName: 'Ceylon Electricity Board (CEB)',
        utilityTrxnCode: 'UTMOB0012',
        imageFileName: 'CebLogo',
      },
      {
        id: '1003',
        utilityDisplayName: 'Lanka Electricity Company (LECO)',
        utilityTrxnCode: 'UTMOB0013',
        imageFileName: 'LecoLogo',
      },
      {
        id: '1004',
        utilityDisplayName: 'Nuwara Eliya Municipal Council',
        utilityTrxnCode: 'UTMOB0014',
        imageFileName: 'NuwaraeliyaMcLogo',
      },
      {
        id: '1005',
        utilityDisplayName: 'Pickme',
        utilityTrxnCode: 'UTMOB0015',
        imageFileName: 'PickmeLogo',
      },
      {
        id: '1006',
        utilityDisplayName: 'SLT (Prepaid)',
        utilityTrxnCode: 'UTMOB0016',
        imageFileName: 'SltMobitelLogo',
      },
      {
        id: '1007',
        utilityDisplayName: 'Sri Lanka Telecom (SLT)',
        utilityTrxnCode: 'UTMOB0017',
        imageFileName: 'SltMobitelLogo',
      },
    ];

    return res;
  }
}
