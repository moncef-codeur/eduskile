Text file: paypal.py
Latest content with line numbers:
1	import paypalrestsdk
2	import os
3	
4	paypalrestsdk.configure({
5	    "mode": os.getenv("PAYPAL_MODE", "sandbox"),
6	    "client_id": os.getenv("PAYPAL_CLIENT_ID", ""),
7	    "client_secret": os.getenv("PAYPAL_CLIENT_SECRET", "")
8	})
9	
10	def create_paypal_payment(amount, currency="USD", description="Payment for Eduskile"):
11	    payment = paypalrestsdk.Payment({
12	        "intent": "sale",
13	        "payer": {"payment_method": "paypal"},
14	        "redirect_urls": {
15	            "return_url": os.getenv("PAYPAL_RETURN_URL", "http://localhost:3000/payment/success"),
16	            "cancel_url": os.getenv("PAYPAL_CANCEL_URL", "http://localhost:3000/payment/cancel")
17	        },
18	        "transactions": [{
19	            "amount": {"total": str(amount), "currency": currency},
20	            "description": description
21	        }]
22	    })
23	    if payment.create():
24	        return payment
25	    else:
26	        raise Exception(payment.error)
27	
28	def execute_paypal_payment(payment_id, payer_id):
29	    payment = paypalrestsdk.Payment.find(payment_id)
30	    if payment.execute({"payer_id": payer_id}):
31	        return payment
32	    else:
33	        raise Exception(payment.error)
34	