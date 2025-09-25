function taiTaiLieu(isFail) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (isFail) {
                reject("Tải thất bại!");
            } else {
                resolve("Tải thành công!");
            }
        }, 2000);
    });
}

taiTaiLieu(false)
    .then(result => console.log(result))
    .catch(error => console.error(error));
