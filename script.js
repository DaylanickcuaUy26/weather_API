async function searchWeather() {
    const city = document.getElementById('cityInput').value;
    const apiKey = "4e323247b65ea40a006d1b47024ce3ea";
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric&lang=vi`;

    try {
        const response = await fetch(url);
        const data = await response.json();

        if (data.cod === 200) {
            document.getElementById("city").textContent = data.name;
      document.getElementById("temp").textContent = `${Math.round(data.main.temp)} °C`;
      document.getElementById("desc").textContent = data.weather[0].description;
      document.getElementById("humidity").textContent = `Độ ẩm: ${data.main.humidity}%`;
      document.getElementById("wind").textContent = `Gió: ${data.wind.speed} m/s`;
      document.getElementById("icon").src = `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;
        } else {
            alert("Không tìm thấy thành phố. Vui lòng thử lại.");
        }
    } catch (error) {
        console.error("Lỗi khi lấy dữ liệu thời tiết:", error);
        alert("Đã xảy ra lỗi. Vui lòng thử lại sau.");
    }

    
}

function updateDateTime() {
    const now = new Date();
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit' };
    const formattedDateTime = now.toLocaleDateString('vi-VN', options);
    document.getElementById('datetime').textContent = formattedDateTime;
}
setInterval(updateDateTime, 1000); // Cập nhật mỗi phút
updateDateTime(); // Gọi hàm ngay khi tải trang
