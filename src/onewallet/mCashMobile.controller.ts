import { Body, Controller, Headers, Post } from '@nestjs/common';

@Controller('mcashmobile')
export class mCashMobileController {
  constructor() {}

  @Post('viewMiniStatement')
  balance(@Headers('authcode') authcode: string, @Body() createTaskDto) {
    // console.log('mCashPromotions utilityTypeCode :>> ', utilityTypeCode);
    console.log('mcashmobile/viewMiniStatement :>> ', createTaskDto);

    if (authcode !== 'CXQmTJ92om2iQyzlnKTGL0yuFsKjkdcA') {
      return {
        resultCode: 1004,
        resultDescription: 'Unauthorized',
      };
    }

    if (createTaskDto.pinNumber !== '4451') {
      return {
        resultCode: '1003',
        resultDesc: 'PIN Validation Failed',
      };
    }

    return {
      language: 'E',
      resultCode: 1000,
      resultDesc: '20260515112459528781',
      replyMsgs: [
        {
          mobileNo: '94705335345',
          replyMsg:
            '1000 D-2026-09-07 WalletTopup 2340\n1001 D-2026-10-03 CebBillPayment 1265\n1003 D-2026-11-04 AIAInsurance 3280\n1004 D-2026-11-13 CebBillPayment 10200\n1005 D-2026-11-14 NWSDB 4350',
        },
      ],
    };
  }

  @Post('changePinNumber')
  changePinNumber(
    @Headers('authcode') authcode: string,
    @Body() createTaskDto,
  ) {
    console.log('mcashmobile/changePinNumber :>> ', createTaskDto);

    if (authcode !== 'CXQmTJ92om2iQyzlnKTGL0yuFsKjkdcA') {
      return {
        resultCode: 1004,
        resultDescription: 'Unauthorized',
      };
    }

    if (createTaskDto.oldPin !== '4451') {
      return {
        resultCode: '1003',
        resultDesc: 'PIN Validation Failed',
        sessionId: null,
        mobileNo: null,
        walletType: null,
        currentBalance: 0.0,
        agentName: null,
      };
    }

    return {
      language: 'E',
      resultCode: 1000,
      resultDesc: '20260515112459528764',
      replyMsgs: [
        {
          mobileNo: '94705335345',
          replyMsg: '1000 2026-09-07 PIN changed successfully',
        },
      ],
    };
  }
}
