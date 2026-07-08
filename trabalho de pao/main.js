let cart = [];

        function addItem(name, price) {
            const existingItem = cart.find(item => item.name === name);
            if (existingItem) {
                existingItem.quantity += 1;
            } else {
                cart.push({ name, price, quantity: 1 });
            }
            updateCart();
        }

        function updateQuantity(name, change) {
            const item = cart.find(item => item.name === name);
            if (item) {
                item.quantity += change;
                if (item.quantity <= 0) {
                    cart = cart.filter(i => i.name !== name);
                }
            }
            updateCart();
        }

        function updateCart() {
            const cartItemsContainer = document.getElementById('cart-items');
            const totalContainer = document.getElementById('cart-total-value');
            
            if (cart.length === 0) {
                cartItemsContainer.innerHTML = '<p class="cart-empty-message">Seu carrinho está vazio.</p>';
                totalContainer.innerText = 'R$ 0,00';
                return;
            }

            cartItemsContainer.innerHTML = '';
            let total = 0;

            cart.forEach(item => {
                const itemTotal = item.price * item.quantity;
                total += itemTotal;

                const itemElement = document.createElement('div');
                itemElement.classList.add('cart-item');
                itemElement.innerHTML = `
                    <div class="cart-item-details">
                        <h4>${item.name}</h4>
                        <small>R$ ${item.price.toFixed(2)} un.</small>
                    </div>
                    <div class="cart-item-actions">
                        <button class="btn-qty" onclick="updateQuantity('${item.name}', -1)">-</button>
                        <span>${item.quantity}</span>
                        <button class="btn-qty" onclick="updateQuantity('${item.name}', 1)">+</button>
                    </div>
                `;
                cartItemsContainer.appendChild(itemElement);
            });

            totalContainer.innerText = `R$ ${total.toFixed(2)}`;
        }

        function checkout(type) {
            if (cart.length === 0) {
                alert('Adicione itens ao carrinho antes de finalizar!');
                return;
            }

            let message = 'Olá! Gostaria de fazer o seguinte pedido:\n\n';
            let total = 0;
            cart.forEach(item => {
                message += `${item.quantity}x ${item.name} - R$ ${(item.price * item.quantity).toFixed(2)}\n`;
                total += item.price * item.quantity;
            });
            message += `\n*Total: R$ ${total.toFixed(2)}*`;

            if (type === 'pedir') {
                const phoneNumber = '(11) 9 8888-8888 '; 
                const url = `https://whatsapp.com{phoneNumber}&text=${encodeURIComponent(message)}`;
                window.open(url, '_blank');
            } else if (type === 'comprar') {
                alert(`Redirecionando para o ambiente seguro de pagamento...\n\nValor a ser cobrado: R$ ${total.toFixed(2)}\nFormas aceitas: Pix, Crédito ou Débito.`);
            }
        }