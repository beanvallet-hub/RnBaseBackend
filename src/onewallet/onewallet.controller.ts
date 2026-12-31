import {
  Controller,
  Post,
  Body,
  Headers,
  Header,
  Param,
  Get,
} from '@nestjs/common';

@Controller('mcashret')
export class OnewalletController {
  constructor() {}

  @Post('agentLogin')
  @Header('x-mob-mgt-client-token', 'mas-t303fjkf8c,xkuejqghy-feiw893731047')
  create(@Body() createTaskDto) {
    console.log('agentLogin data :>> ', createTaskDto);

    // return {
    //   mobileNo: '0719828728',
    //   walletType: 'VDR', // user type
    //   sessionId: 'mas-session-id-csfse83-sefelldkju292cmd,-sfsefurtyv',
    //   currentBalance: 102.2,

    //   resultCode: 1000,

    //   replyMsgs: {
    //     replyMsg: 'Login successful', // STRING
    //   },

    //   language: 'en',
    // };

    if (!(
      createTaskDto.deviceId === 'f3a388e7-607f-441a-ae5d-b345e9e89e9b' ||
      createTaskDto.deviceId === '27d18f3a-b4b4-4142-af30-454b9ebb74b3' ||
      createTaskDto.deviceId === '002bc258-12d2-4f19-92b3-7dd080a94c9a'
    )) {
      console.log('agentLogin Active Device Not Found');

      return {
        resultCode: '1001',
        resultDesc: 'Active Device Not Found',
        sessionId: null,
        mobileNo: null,
        walletType: null,
        currentBalance: 0.0,
        agentName: null,
      };
    }

    if (
      createTaskDto.pin === '4451' &&
      createTaskDto.mobileNo === '0718828728'
    ) {
      console.log('agentLogin SUCCESS');

      return {
        resultCode: '1000',
        resultDesc: 'SUCCESS',
        sessionId: 'CXQmTJ92om2iQyzlnKTGL0yuFsKjkdcA',
        mobileNo: '0718828728',
        walletType: 'RES', // Retailer
        // walletType: 'DST', // USER_DISTRIBUTOR
        // walletType: 'DSR', // USER_DSR
        // walletType: 'VDR', // USER_VENDOR
        currentBalance: 983859.0,
        agentName: 'A.D. Sandun Perera',
      };
    }

    console.log('agentLogin PIN Validation Failed');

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

  @Post('directUtilPaymentMC')
  payUtil(@Body() paymentData, @Headers('authcode') authcode: string) {
    console.log('payUtil paymentData :>> ', paymentData);

    console.log('authcode :>> ', authcode);

    if (authcode !== 'CXQmTJ92om2iQyzlnKTGL0yuFsKjkdcA') {
      return {
        resultCode: 1004,
        resultDesc: 'Unauthorized',
      };
    }

    if (
      !paymentData.mobileNo ||
      !paymentData.cusMobileNo ||
      !paymentData.accNumber ||
      !paymentData.amount ||
      !paymentData.pinNumber
    ) {
      return {
        resultCode: 1008,
        resultDesc: 'Invalid data',
      };
    }

    if (paymentData.mobileNo !== '0718828728') {
      return {
        resultCode: 1005,
        resultDesc: 'wallet not found',
      };
    }

    if (paymentData.pinNumber !== '4451') {
      return {
        resultCode: '1003',
        resultDesc: 'PIN Validation Failed',
      };
    }

    const now = new Date();

    const res = {
      language: 'E',
      resultCode: 1000,
      resultDesc: '20260515112459528780',
      replyMsgs: [
        {
          mobileNo: paymentData.mobileNo,
          replyMsg: `mCash Utility Payment:\n ${paymentData.cusMobileNo} ${now.getFullYear()}-${now.getMonth() + 1}-${now.getDate()} ${now.getHours()}:${now.getMinutes()} EDL Utility Account No ${paymentData.accNumber}  Rs.${paymentData.amount} Transaction Charge Rs.30.00 Ref No 528780`,
        },
      ],
    };

    return res;
  }

  @Post('cashINToWallet')
  mcashTopup(@Body() paymentData, @Headers('authcode') authcode: string) {
    console.log('mcashTopup paymentData :>> ', paymentData);

    console.log('authcode :>> ', authcode);

    if (authcode !== 'CXQmTJ92om2iQyzlnKTGL0yuFsKjkdcA') {
      return {
        resultCode: 1004,
        resultDesc: 'Unauthorized',
      };
    }

    if (
      !paymentData.cusMobileNo ||
      !paymentData.payerNIC ||
      !paymentData.amount ||
      !paymentData.mobileNo ||
      !paymentData.media ||
      !paymentData.pinNumber
    ) {
      return {
        resultCode: 1008,
        resultDesc: 'Invalid data',
      };
    }

    if (paymentData.mobileNo !== '0718828728') {
      return {
        resultCode: 1005,
        resultDesc: 'wallet not found',
      };
    }

    if (paymentData.pinNumber !== '4451') {
      return {
        resultCode: '1003',
        resultDesc: 'PIN Validation Failed',
      };
    }

    const now = new Date();

    const res = {
      language: 'E',
      resultCode: 1000,
      resultDesc: '20260515112459528780',
      replyMsgs: [
        {
          mobileNo: paymentData.mobileNo,
          replyMsg: `mCash Topup:\n ${paymentData.cusMobileNo} ${now.getFullYear()}-${now.getMonth() + 1}-${now.getDate()} ${now.getHours()}:${now.getMinutes()} Payer NIC ${paymentData.payerNIC}  Rs.${paymentData.amount} Transaction Charge Rs.30.00 Ref No 528780`,
        },
      ],
    };

    return res;
  }

  @Post('cashOutFromWallet')
  mcashWithdrawal(@Body() paymentData, @Headers('authcode') authcode: string) {
    console.log('mcashWithdrawal paymentData :>> ', paymentData);

    console.log('authcode :>> ', authcode);

    if (authcode !== 'CXQmTJ92om2iQyzlnKTGL0yuFsKjkdcA') {
      return {
        resultCode: 1004,
        resultDesc: 'Unauthorized',
      };
    }

    if (
      !paymentData.cusMobileNo ||
      !paymentData.amount ||
      !paymentData.pinNumber ||
      !paymentData.option ||
      !paymentData.mobileNo ||
      !paymentData.media
    ) {
      return {
        resultCode: 1008,
        resultDesc: 'Invalid data',
      };
    }

    if (paymentData.mobileNo !== '0718828728') {
      return {
        resultCode: 1005,
        resultDesc: 'wallet not found',
      };
    }

    if (paymentData.pinNumber !== '4451') {
      return {
        resultCode: '1003',
        resultDesc: 'PIN Validation Failed',
      };
    }

    const now = new Date();

    const res = {
      language: 'E',
      resultCode: 1000,
      resultDesc: '20260515112459528780',
      replyMsgs: [
        {
          mobileNo: paymentData.mobileNo,
          replyMsg: `mCash Withdrawal:\n ${paymentData.cusMobileNo} ${now.getFullYear()}-${now.getMonth() + 1}-${now.getDate()} ${now.getHours()}:${now.getMinutes()}  Rs.${paymentData.amount} Transaction Charge Rs.30.00 Ref No 528780`,
        },
      ],
    };

    return res;
  }

  @Post('distributorRePurchace')
  distributorRePurchace(
    @Body() paymentData,
    @Headers('authcode') authcode: string,
  ) {
    console.log('distributorRePurchace paymentData :>> ', paymentData);

    console.log('authcode :>> ', authcode);

    if (authcode !== 'CXQmTJ92om2iQyzlnKTGL0yuFsKjkdcA') {
      return {
        resultCode: 1004,
        resultDesc: 'Unauthorized',
      };
    }

    if (
      !paymentData.repMobile ||
      !paymentData.amount ||
      !paymentData.pinNumber ||
      !paymentData.mobileNo ||
      !paymentData.media
    ) {
      return {
        resultCode: 1008,
        resultDesc: 'Invalid data',
      };
    }

    if (paymentData.mobileNo !== '0718828728') {
      return {
        resultCode: 1005,
        resultDesc: 'wallet not found',
      };
    }

    if (paymentData.pinNumber !== '4451') {
      return {
        resultCode: '1003',
        resultDesc: 'PIN Validation Failed',
      };
    }

    const now = new Date();

    const res = {
      language: 'E',
      resultCode: 1000,
      resultDesc: '20260515112459528753',
      replyMsgs: [
        {
          mobileNo: paymentData.mobileNo,
          replyMsg: `mCash distributorRePurchace:\n ${paymentData.repMobile} ${now.getFullYear()}-${now.getMonth() + 1}-${now.getDate()} ${now.getHours()}:${now.getMinutes()}  Rs.${paymentData.amount} Transaction Charge Rs.30.00 Ref No 528781`,
        },
      ],
    };

    return res;
  }

  @Post('counterPayments')
  counterPayment(@Body() paymentData, @Headers('authcode') authcode: string) {
    console.log('distributorRePurchace paymentData :>> ', paymentData);

    console.log('authcode :>> ', authcode);

    if (authcode !== 'CXQmTJ92om2iQyzlnKTGL0yuFsKjkdcA') {
      return {
        resultCode: 1004,
        resultDesc: 'Unauthorized',
      };
    }

    if (
      !paymentData.cusMobileNo ||
      !paymentData.amount ||
      !paymentData.pinNumber ||
      !paymentData.mobileNo ||
      !paymentData.media
    ) {
      return {
        resultCode: 1008,
        resultDesc: 'Invalid data',
      };
    }

    if (paymentData.mobileNo !== '0718828728') {
      return {
        resultCode: 1005,
        resultDesc: 'wallet not found',
      };
    }

    if (paymentData.pinNumber !== '4451') {
      return {
        resultCode: '1003',
        resultDesc: 'PIN Validation Failed',
      };
    }

    const now = new Date();

    const res = {
      language: 'E',
      resultCode: 1000,
      resultDesc: '20260515112459528239',
      replyMsgs: [
        {
          mobileNo: paymentData.mobileNo,
          replyMsg: `mCash counterPayments:\n ${paymentData.cusMobileNo} ${now.getFullYear()}-${now.getMonth() + 1}-${now.getDate()} ${now.getHours()}:${now.getMinutes()}  Rs.${paymentData.amount} Transaction Charge Rs.30.00 Ref No 528632`,
        },
      ],
    };

    return res;
  }

  @Post('getNewRetPerformance')
  getNewRetPerformance(@Body() paymentData, @Headers('authcode') authcode: string) {
    console.log('getNewRetPerformance paymentData :>> ', paymentData);

    console.log('authcode :>> ', authcode);

    if (authcode !== 'CXQmTJ92om2iQyzlnKTGL0yuFsKjkdcA') {
      return {
        resultCode: 1004,
        resultDesc: 'Unauthorized',
      };
    }

    if (
      !paymentData.from ||
      !paymentData.to ||
      !paymentData.pinNumber ||
      !paymentData.mobileNo ||
      !paymentData.media
    ) {
      return {
        resultCode: 1008,
        resultDesc: 'Invalid data',
      };
    }

    if (paymentData.mobileNo !== '0718828728') {
      return {
        resultCode: 1005,
        resultDesc: 'wallet not found',
      };
    }

    if (paymentData.pinNumber !== '4451') {
      return {
        resultCode: '1003',
        resultDesc: 'PIN Validation Failed',
      };
    }

    // const now = new Date();

    const res = {
      language: 'E',
      resultCode: 1000,
      resultDesc: '202605141143459528239',
      replyMsgs: [
        {
          mobileNo: paymentData.mobileNo,
          replyMsg: "Month Target: 1200.00\nachieved: 1,040.00"
        },
      ],
    };

    return res;
  }

  @Post('getRetPerformance')
  getRetPerformance(@Body() paymentData, @Headers('authcode') authcode: string) {
    console.log('getRetPerformance paymentData :>> ', paymentData);

    console.log('authcode :>> ', authcode);

    if (authcode !== 'CXQmTJ92om2iQyzlnKTGL0yuFsKjkdcA') {
      return {
        resultCode: 1004,
        resultDesc: 'Unauthorized',
      };
    }

    if (
      !paymentData.pinNumber ||
      !paymentData.mobileNo ||
      !paymentData.media
    ) {
      return {
        resultCode: 1008,
        resultDesc: 'Invalid data',
      };
    }

    if (paymentData.mobileNo !== '0718828728') {
      return {
        resultCode: 1005,
        resultDesc: 'wallet not found',
      };
    }

    if (paymentData.pinNumber !== '4451') {
      return {
        resultCode: '1003',
        resultDesc: 'PIN Validation Failed',
      };
    }

    // const now = new Date();

    const res = {
      language: 'E',
      resultCode: 1000,
      resultDesc: '2026051511245956235139',
      replyMsgs: [
        {
          mobileNo: paymentData.mobileNo,
          replyMsg: "Month Target: 2000.00\nachieved: 1,040.00",
        },
      ],
    };

    return res;
  }

  @Get('walletBalance/:mobno')
  balance(
    @Param('mobno') mobileNo: string,
    @Headers('authcode') authcode: string,
  ) {
    console.log('walletBalance mobileNo :>> ', mobileNo);
    console.log('authcode :>> ', authcode);

    if (authcode !== 'CXQmTJ92om2iQyzlnKTGL0yuFsKjkdcA') {
      return {
        resultCode: 1004,
        resultDescription: 'Unauthorized',
      };
    }

    if (mobileNo !== '0718828728') {
      return {
        resultCode: 1005,
        resultDescription: 'wallet not found',
      };
    }

    return {
      resultCode: 1000,
      resultDescription: 'SUCCESS',
      returnObject: 129310.08,
    };
  }
}
