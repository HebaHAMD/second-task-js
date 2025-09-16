function convertDollar() {
    var dollar = document.getElementById("dollar").value;
    var result = document.getElementById("result");

    if (dollar === "") {
        result.innerHTML = "Enter Data";
        return false;
    } else if (isNaN(dollar)) {
        result.innerHTML = "Enter Number Not Text";
        return false;
    }

    dollar = parseFloat(dollar);

    if (dollar <= 0) {
        result.innerHTML = "Enter Positive Number More Than Zero";
        return false;
    }

    // سعر الدولار ثابت (55)
    var rate = 55;
    var egp = dollar * rate;

    result.innerHTML = dollar + " $ = " + egp.toFixed(2) + " Egyptian Pound";
    return false; // يمنع الفورم من عمل refresh
}


