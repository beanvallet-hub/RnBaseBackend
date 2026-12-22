# onewallet util type - endpoint

``` javascript
switch (utilType){
                case Constants.UTILITY_PAYMENT_KEY  :
                case Constants.INSURANCE_PAYMENT_KEY :
                case Constants.LEASING_PAYMENT_KEY :
                case Constants.EDUCATION_PAYMENT_KEY :
                case Constants.HEALTH_PAYMENT_KEY :
                case Constants.DONATION_PAYMENT_KEY :
                case Constants.MOBILE_PAYMENT_KEY :
                case Constants.OTHER_PAYMENT_KEY :{
                    try {
                        mfp.send_request(Constants.WL_JSON_REQUEST, Constants.BILL_UTILITY_URL, request, utilType,"Processing Request...", BillPayments.this, true);
                    } catch (JSONException e) {
                        e.printStackTrace();
                    }
                    break;
                }
                case Constants.BUSINESS_CODE_PAYMENTS :{
                    try {
                        mfp.send_request(Constants.WL_JSON_REQUEST, Constants.DIRECT_PAY_INSTITUTE_URL, request, utilType,"Processing Request...", BillPayments.this, true);
                    } catch (JSONException e) {
                        e.printStackTrace();
                    }
                }
            }

```
