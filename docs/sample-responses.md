2026-05-15 11:23:53 INFO c.m.o.u.WSCalls [default task-11138] onewallet_adapter : 172.26.243.151 : mcashret/agentLogin : {"pin":"9999","mobileNo":"0705335345","deviceId":"bc907aaf-bf90-4711-8a54-482462da9960","uuid":"bc907aaf-bf90-4711-8a54-482462da9960-1778824154492"} : {"resultCode":"1000","resultDesc":"SUCCESS","sessionId":"CXQmTJ92om2iQyzlnKTGL0yuFsKjkdcA","mobileNo":"0705335345","walletType":"RES","currentBalance":983859.0,"agentName":"TestRe555"}

 
2026-05-15 11:25:03 INFO c.m.o.u.WSCalls [default task-11138] onewallet_adapter : 172.26.243.151 : mcashret/directUtilPaymentMC : {"amount":"60","accNumber":"5207505203","cusMobileNo":"0705348610","pinNumber":"9999","mobileNo":"0705335345","media":"app","utilType":"EDPL014900"} : {"language":"E","resultCode":1000,"resultDesc":"20260515112459528780","replyMsgs":[{"mobileNo":"94705335345","replyMsg":"mCash Utility Payment:\n 0705348610 2026-05-15 11:24 EDL Utility Account No 5207505203  Rs.60.00 Transaction Charge Rs.30.00 Ref No 528780"}]}

 
2026-05-15 11:26:31 INFO c.m.o.u.WSCalls [default task-11137] onewallet_adapter : 172.26.243.151 : mcashret/walletBalance/0705335345 : {} : {"resultCode":1000,"resultDescription":"SUCCESS","returnObject":1273101.08}
 

 2026-05-15 11:23:53 INFO c.m.o.u.WSCalls [default task-11138] onewallet_adapter : 172.26.243.151 : mcashret/agentLogin : {"pin":"9999","mobileNo":"0705335345","deviceId":"bc907aaf-bf90-4711-8a54-482462da9960","uuid":"bc907aaf-bf90-4711-8a54-482462da9960-1778824154492"} : 
 
 
{
  "resultCode":"1000",
  "resultDesc":"SUCCESS",
  "sessionId":"CXQmTJ92om2iQyzlnKTGL0yuFsKjkdcA",
  "mobileNo":"0705335345",
  "walletType":"RES",
  "currentBalance":983859.0,
  "agentName":"TestRe555"
}

Error responses
{
    "resultCode": "1001",
    "resultDesc": "Active Device Not Found",
    "sessionId": null,
    "mobileNo": null,
    "walletType": null,
    "currentBalance": 0.0,
    "agentName": null
}

{
    "resultCode": "1003",
    "resultDesc": "PIN Validation Failed",
    "sessionId": null,
    "mobileNo": null,
    "walletType": null,
    "currentBalance": 0.0,
    "agentName": null
}




 
2026-05-15 11:26:31 INFO c.m.o.u.WSCalls [default task-11137] onewallet_adapter : 172.26.243.151 : mcashret/walletBalance/0705335345 : {} : 

{ 
    "resultCode":1000,
    "resultDescription":"SUCCESS",
    "returnObject":1273101.08
}



2026-05-15 11:25:03 INFO c.m.o.u.WSCalls [default task-11138] onewallet_adapter : 172.26.243.151 : 

mcashret/directUtilPaymentMC

{
    "amount":"60",
    "accNumber":"5207505203",
    "cusMobileNo":"0705348610",
    "pinNumber":"9999",
    "mobileNo":"0705335345",
    "media":"app",
    "utilType":"EDPL014900"
}

{
    "language":"E",
    "resultCode":1000,
    "resultDesc":"20260515112459528780",
    "replyMsgs":[
        {
            "mobileNo": "94705335345",
            "replyMsg": "mCash Utility Payment:\n 0705348610 2026-05-15 11:24 EDL Utility Account No 5207505203  Rs.60.00 Transaction Charge Rs.30.00 Ref No 528780"
        }
            ]
}
