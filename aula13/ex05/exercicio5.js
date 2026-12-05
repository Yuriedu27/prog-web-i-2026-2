const temperaturas = [8, 22, 35, 14, 28, 40, 17];

temperaturas.forEach(function (temperatura) {
    if (temperatura < 15) {
        console.log("🥶 Frio");
    } else if (temperatura <= 30) {
        console.log("✅ Ok");
    } else {
        console.log("🔥 Calor");
    }
});