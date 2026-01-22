while (true) {
    let yeuCau = prompt("Có yêu cầu đặt mượn trước mới không? (có/không)").trim().toLowerCase
    if (yeuCau === "không") {
        
    }

    if (yeuCau === "có") {
        let name = prompt("Nhập tên bạn vào đây?")
        let idBook = prompt("NMhập mã sách muốn đọc trước?")
        let nameBook = prompt("Nhập tên sách?")
        let soNgayDuKienCho
        do {
            soNgayDuKienCho = +prompt("Hãy nhập số ngày dự kiế chờ?")
        } while (soNgayDuKienCho <1);

        let soUuTien = Number(prompt("Hãy nhập số ưu tiên của bạn vào đây"))
         
        if (soNgayDuKienCho > 45) {
            soYeuCauBiTuChoi++
            console.log("Từ chối: Thời gian chờ quá lâu (>45 ngày)");
        } else if(soUuTien === "3"){
            soDatThanhCong++
            console.log("Đặt trước thành công - Ưu tiên đặc cách cao nhất");
        }else if (soUuTien === 2 && soNgayDuKienCho <= 30) {
            soDatThanhCong++
            console.log("Đặt trước thành công - Ưu tiên giảng viên/nghiên cứu");
        }else if (soUuTien === 1 && soNgayDuKienCho <= 21) {
            soDatThanhCong++
            console.log(	"Đặt trước thành công");
            
        } else {
            soChoXetDuyet++
            console.log(	"Đặt trước tạm thời - Chờ xét duyệt thêm")
        }
    }  
}
