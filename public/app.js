document.addEventListener('DOMContentLoaded', () => {
    const button = document.getElementById('load');
    const resultDiv = document.getElementById('result');

    if (!button || !resultDiv) return; 

    button.addEventListener('click', async () => {
        try {
            const response = await fetch('/api/user');
            if (!response.ok) throw new Error('Network response was not ok');
            const data = await response.json();

            resultDiv.innerHTML = `
                <div class="card">
                    <img src="${data.user.picture}" alt="User Photo">
                    <h2>${data.user.firstName} ${data.user.lastName}</h2>
                    <p><b>Gender:</b> ${data.user.gender}</p>
                    <p><b>Age:</b> ${data.user.age}</p>
                    <p><b>Date of Birth:</b> ${data.user.dob}</p>
                    <p><b>City:</b> ${data.user.city}</p>
                    <p><b>Country:</b> ${data.user.country}</p>
                    <p><b>Address:</b> ${data.user.address}</p>
                </div>

                <div class="card">
                    <h3>Country Information</h3>
                    <img src="${data.country.flag}" alt="Flag">
                    <p><b>Capital:</b> ${data.country.capital}</p>
                    <p><b>Languages:</b> ${data.country.languages}</p>
                    <p><b>Currency:</b> ${data.country.currency}</p>
                    <p><b>Exchange Rates:</b><br>
                       1 ${data.exchange.base} = ${data.exchange.USD} USD<br>
                       1 ${data.exchange.base} = ${data.exchange.KZT} KZT
                    </p>
                </div>

                <div class="card">
                    <h3>News</h3>
                    ${data.news.map(n => `
                        <div class="news-item">
                            ${n.image ? `<img src="${n.image}" alt="News Image">` : ''}
                            <h4>${n.title}</h4>
                            <p>${n.description || ''}</p>
                            <a href="${n.url}" target="_blank">Read more</a>
                        </div>
                    `).join('')}
                </div>
            `;
        } catch (err) {
            console.error(err);
            resultDiv.innerHTML = `<p style="color:red;">Ошибка при загрузке данных.</p>`;
        }
    });
});
