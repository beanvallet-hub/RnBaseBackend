
# wallet balance


GET {baseURL}/mcashret/walletBalance/{mobile_number} HTTP/1.1
content-type: application/json
AuthCode: {SESSION_ID}



## Example



{ 
    "resultCode":1000,
    "resultDescription":"SUCCESS",
    "returnObject":1273101.08
}



# 

GET {baseURL}/mCashPromotions/utilitytyperes/{UTIL_TYPE_NUMBER}
content-type: application/json
AuthCode: {SESSION_ID}


response
[
    { 
        id: '',
        utilityDisplayName: '',
        utilityTrxnCode: '',
        imageFileName: '',    
    }, 
    ...
]


### mobile 
[
  {
    "id": 22,
    "utilityDisplayName": "Hutch (072)",
    "imageFileName": "https://www.mcash.lk/mCashPromotions/photo/20201214194935",
    "categoryTypeId": 8,
    "utilityTrxnCode": "ETIL004814"
  },
  {
    "id": 21,
    "utilityDisplayName": "Hutch (078)",
    "imageFileName": "https://www.mcash.lk/mCashPromotions/photo/20201214194913",
    "categoryTypeId": 8,
    "utilityTrxnCode": "HUTU004814"
  },
  {
    "id": 2,
    "utilityDisplayName": "Mobitel",
    "imageFileName": "https://www.mcash.lk/mCashPromotions/photo/20210101000801",
    "categoryTypeId": 8,
    "utilityTrxnCode": "MOBU004814"
  }
]


##  MCash Topup customer

http://10.0.2.2:3000/mcashret/cashINToWallet


{
  "cusMobileNo": "0714512455",
  "payerNIC": "952851060V",
  "amount": "2300",
  "pinNumber": "4451",
  "mobileNo": "0718828728",
  "media": "app"
}




## Mcash withdrawal

http://10.0.2.2:3000/mcashret/cashOutFromWallet

{
  "cusMobileNo": "0718865433",
  "amount": "3000",
  "pinNumber": "4445",
  "option": "WEB",
  "mobileNo": "0718828728",
  "media": "app"
}




### transaction summary
http://10.0.2.2:3000/mcashmobile/viewMiniStatement

{
  "pinNumber":"4451",
  "limit":"10",
  "mobileNo":"0718828728",
  "media":"app"
}



{
    "language":"E",
    "resultCode":1000,
    "resultDesc":"20260515112459528781",
    "replyMsgs":[
              {
                  "mobileNo": "94705335345",
                  "replyMsg": "1000 D-2026-09-07 2340 WalleTopup\n1001 D-2026-10-03 1265 CebBillPayment"
                  
                  
                  "replyMsg": "<id>space<date>space<amount>space<type>\n
                  <id>space<date>space<amount>space<type>\n
                  <id>space<date>space<amount>space<type>\n
                  <id>space<date>space<amount>space<type>\n"


              }
            ]
}


### Change PIN

request url : http://10.0.2.2:3000/mcashmobile/changePinNumber

{
  "oldPin":"4451",
  "newPin":"4452",
  "newPin1":"4452",
  "mobileNo":"0718828728",
  "media":"app"
}



### transfer to distributor

http://10.0.2.2:3000/mcashret/distributorRePurchace

{
  "repMobile": "0712737332",
  "amount": "200",
  "pinNumber": "4451",
  "mobileNo": "0718828728",
  "media": "app"
}


### Receive payments (USER_VENDOR)

http://10.0.2.2:3000/mcashret/counterPayments

{
  "cusMobileNo": "0714453633",
  "amount": "4000",
  "pinNumber": "4451",
  "mobileNo": "0718828728",
  "media": "app"
}



### Check Performance
http://10.0.2.2:3000/mcashret/getNewRetPerformance

{
  "from": "26\/12\/08",
  "to": "26\/12\/18",
  "pinNumber": "4451",
  "mobileNo": "0718828728",
  "media": "app"
}


### Check Target
http://10.0.2.2:3000/mcashret/getRetPerformance

{
  "pinNumber": "4451",
  "mobileNo": "0718828728",
  "media": "app"
}


ret performance response
 
{
    "language": "E",
    "resultCode": 1000,
    "resultDesc": "Month Target: 0.00\nachieved: 1,040.00",
    "replyMsgs": [
        {
            "mobileNo": "94705335345",
            "replyMsg": "Month Target: 0.00\nachieved: 1,040.00"
        }
    ]
}



### Original
https://stgmfp.mobitel.lk/mas/api/middlewares/oneWalletMW/v2/mcashret/getNewRetPerformance


Sample payload
{
  "from": "26\/12\/08",
  "to": "26\/12\/18",
  "pinNumber": "4451",
  "mobileNo": "0718828728",
  "media": "app"
}

https://stgmfp.mobitel.lk/mas/api/middlewares/oneWalletMW/v2/mcashret/getRetPerformance

Sample payload

{
  "pinNumber": "4451",
  "mobileNo": "0718828728",
  "media": "app"
}