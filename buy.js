Script.js
        const productPrice = 149.99;
        let selectedPaymentMethod = '';
        let orderCounter = localStorage.getItem('orderCounter') || 1;


        function showPaymentMethods() {
            document.getElementById('paymentMethods').style.display = 'block';
            hideAllPaymentForms();
        }


        function selectPayment(method) {
            selectedPaymentMethod = method;
            
            // Remove selected class from all options
            document.querySelectorAll('.payment-option').forEach(opt => {
                opt.classList.remove('selected');
            });
            
            // Add selected class to clicked option
            event.currentTarget.classList.add('selected');
            
            hideAllPaymentForms();
            
            switch(method) {
                case 'gpay':
                    document.getElementById('gpayScanner').style.display = 'block';
                    break;
                case 'card':
                    document.getElementById('cardForm').style.display = 'block';
                    break;
                case 'cash':
                    document.getElementById('cashForm').style.display = 'block';
                    break;
            }
        }


        function hideAllPaymentForms() {
            document.getElementById('gpayScanner').style.display = 'none';
            document.getElementById('cardForm').style.display = 'none';
            document.getElementById('cashForm').style.display = 'none';
        }


        function formatCardNumber(input) {
            let value = input.value.replace(/\D/g, '');
            value = value.replace(/(\d{4})(?=\d)/g, '$1 ');
            input.value = value;
        }


        function formatExpiry(input) {
            let value = input.value.replace(/\D/g, '');
            if (value.length >= 2) {
                value = value.substring(0, 2) + '/' + value.substring(2, 4);
            }
            input.value = value;
        }


        function processGPayPayment() {
            showProcessing();
            setTimeout(() => {
                completePayment('gpay', 'Paid');
            }, 3000);
        }


        function processCardPayment() {
            const cardNumber = document.getElementById('cardNumber').value;
            const cardName = document.getElementById('cardName').value;
            const expiryDate = document.getElementById('expiryDate').value;
            const cvv = document.getElementById('cvv').value;


            if (!cardNumber || !cardName || !expiryDate || !cvv) {
                alert('Please fill all card details');
                return;
            }


            showProcessing();
            setTimeout(() => {
                completePayment('card', 'Paid');
            }, 3000);
        }


        function processCashPayment() {
            showProcessing();
            setTimeout(() => {
                completePayment('cash', 'Pending Payment');
            }, 2000);
        }


        function showProcessing() {
            hideAllPaymentForms();
            document.getElementById('paymentMethods').style.display = 'none';
            document.getElementById('processing').style.display = 'block';
        }


        function completePayment(method, status) {
            document.getElementById('processing').style.display = 'none';
            
            const order = {
                id: 'ORD' + String(orderCounter).padStart(4, '0'),
                product: 'Wireless Bluetooth Headphones',
                amount: productPrice,
                paymentMethod: method,
                status: status,
                timestamp: new Date().toLocaleString(),
                gpayNumber: method === 'gpay' ? '90038 50500' : null
            };
            
            saveOrder(order);
            
            document.getElementById('orderId').textContent = order.id;
            document.getElementById('orderStatus').textContent = status;
            document.getElementById('successMessage').style.display = 'block';
            
            orderCounter++;
            localStorage.setItem('orderCounter', orderCounter);
        }


        function saveOrder(order) {
            let orders = JSON.parse(localStorage.getItem('orders')) || [];
            orders.unshift(order);
            localStorage.setItem('orders', JSON.stringify(orders));
            console.log('Order saved:', order);
        }

        console.log('Payment system ready. Previous orders:', JSON.parse(localStorage.getItem('orders')) || [])