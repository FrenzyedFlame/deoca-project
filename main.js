let placingMarker = false;
let DB = {

    projects: [
        {
            id: 'p1',
            name: 'Hầm Hải Vân',
            status: 'completed',
            type: 'tunnel',
            ppp: true,
            start: '01/04/2000',
            end: '05/06/2005',
            budget: '7,000 tỷ VNĐ',
            location: 'Đà Nẵng – Thừa Thiên Huế',
            desc: 'Hầm đường bộ dài nhất Đông Nam Á thời điểm khai thác, xuyên qua đèo Hải Vân, nối Đà Nẵng và Thừa Thiên Huế.',
            img: 'images/Ham/4.1Hầm Hải Vân.png',
            x: 46.5, y: 45.2,
            extra: [
                { label: 'Chiều dài', value: '6.280 m' },
                { label: 'Nhà thầu', value: 'Liên danh Nhật Bản – Việt Nam' }
            ]
        },
        {
            id: 'p2',
            name: 'Hầm Đèo Cả',
            status: 'completed',
            type: 'tunnel',
            ppp: true,
            start: '15/10/2012',
            end: '21/08/2017',
            budget: '15.603 tỷ VNĐ',
            location: 'Phú Yên – Khánh Hòa',
            desc: 'Hầm đường bộ qua đèo Cả, thuộc dự án hầm đường bộ Đèo Cả trên Quốc lộ 1A. Đây là dự án PPP đầu tiên trong lĩnh vực hạ tầng giao thông quy mô lớn tại Việt Nam.',
            img: 'images/Ham/1.Hầm Đèo Cả.jpg',
            x: 54.3, y: 65.1,
            extra: [
                { label: 'Chiều dài', value: '4.125 m' },
                { label: 'Hình thức', value: 'BOT (PPP)' }
            ]
        },
        {
            id: 'p3',
            name: 'Sân bay Long Thành',
            status: 'ongoing',
            type: 'airport',
            ppp: false,
            start: '07/2023',
            end: '31/12/2026',
            budget: '2.630 tỷ VNĐ',
            location: 'Đồng Nai',
            desc: 'Cảng hàng không quốc tế Long Thành – dự án hạ tầng hàng không trọng điểm quốc gia, công suất giai đoạn 1 đạt 25 triệu khách/năm. ',
            img: 'images/SanBay/1.Sân bay Long Thành.jpg' ,
            x: 38.4, y: 76,
            extra: [
                { label: 'Diện tích', value: '5.000 ha' },
                { label: 'Công suất', value: '25 triệu khách/năm (GĐ1)' },
            ]
        },
        {
            id: 'p4',
            name: 'Đường sắt tốc độ cao Việt Nam-Lào',
            status: 'proposed',
            type: 'railway',
            ppp: false,
            start: 'Dự kiến 2027',
            end: 'Dự kiến 2045',
            budget: '67,34 tỷ USD',
            location: 'Hà Nội – TP. Hồ Chí Minh',
            desc: 'Tuyến đường sắt tốc độ cao Bắc – Nam với vận tốc thiết kế 350 km/h, rút ngắn thời gian di chuyển Hà Nội – TP.HCM xuống còn khoảng 5 tiếng rưỡi.',
            img: 'images/DuongSat/Đường sắt Việt Nam – Lào (Mụ Giạ – Vũng Áng).jpg',
            x: 35.3, y: 35,
            extra: [
                { label: 'Tổng chiều dài', value: '1.541 km' },
                { label: 'Vận tốc thiết kế', value: '350 km/h' },
                { label: 'Số ga', value: '23 ga' }
            ]
        },
        {
            id: 'p5',
            name: 'Cao tốc Đồng Đăng-Trà Lĩnh',
            status: 'ongoing',
            type: 'highway',
            ppp: true,
            start: 'Dự kiến 2027',
            end: 'Dự kiến 2045',
            budget: '67,34 tỷ VNĐ',
            location: 'Hà Nội – TP. Hồ Chí Minh',
            desc: 'Tuyến đường sắt tốc độ cao Bắc – Nam với vận tốc thiết kế 350 km/h, rút ngắn thời gian di chuyển Hà Nội – TP.HCM xuống còn khoảng 5 tiếng rưỡi. ',
            img: 'images/CaoToc/2.2Đồng Đăng – Trà Lĩnh.jpg',
            x: 37.5, y: 5.6,
            extra: [
                { label: 'Tổng chiều dài', value: '1.541 km' },
                { label: 'Vận tốc thiết kế', value: '350 km/h' },
                { label: 'Số ga', value: '23 ga' }
            ]
        },
        {
            id: 'p6',
            name: 'Hầm Cù Mông',
            status: 'completed',
            type: 'tunnel',
            ppp: true,
            start: '',
            end: '',
            budget: '67,34 tỷ VNĐ',
            location: 'Bình Định – Phú Yên',
            desc: 'Hầm đèo Cù Mông là một hạng mục thuộc dự án hầm đường bộ qua Đèo Cả (bao gồm hầm Đèo Cả, hầm Cổ Mã, hầm Cù Mông). Tuyến hầm Cù Mông được thực hiện theo hình thức BOT với phương án phân kỳ đầu tư. Giai đoạn 1 sẽ thi công 2 ống hầm theo quy mô mặt cắt hầm Đèo Cả, hoàn thiện để khai thác 1 ống hầm, ống còn lại dùng làm hầm lánh nạn. Đường dẫn làm đủ bề rộng nền 20,5m nhưng mặt đường hoàn thiện 2 làn xe và dải an toàn với tổng bề rộng 11m. ',
            img: 'images/Ham/3.2hầm Cù Mông.webp',
            x: 53.4, y: 60.9,
            extra: [
                { label: 'Tổng chiều dài', value: '6,62 km' },
                { label: 'Vận tốc thiết kế', value: '80 km/h' },
            ]
        },
        {
            id: 'p7',
            name: 'Cao tốc Hữu Nghị-Chi Lăng',
            status: 'ongoing',
            type: 'highway',
            ppp: true,
            start: '21/4/2024',
            budget: '>11,000 tỷ VNĐ',
            location: 'Hữu Nghị-Chi Lăng',
            desc: 'Là phân đoạn đầu của trục cao tốc Bắc – Nam phía Đông, dự án cao tốc Hữu Nghị – Chi Lăng có chiều dài gần 60 km, đi qua 7 xã, phường trên địa bàn tỉnh Lạng Sơn, với tổng mức đầu tư trên 11.000 tỷ đồng. Đây là cột mốc quan trọng góp phần hoàn thành “mệnh lệnh trái tim” của Thủ tướng Chính phủ, hiện thực hóa mục tiêu nối liền mạng lưới cao tốc 3.000 km từ Cao Bằng đến Cà Mau.',
            img: 'images/CaoToc/1.3 Cao tốc Hữu Nghị-Chi Lăng.png',
            x: 36.5, y: 7.7,
            extra: [
                { label: 'Tổng chiều dài', value: '59,87 km' },
                { label: 'Hình thức', value: 'BOT (PPP)' }
            ]
        },
        {
            id: 'p8',
            name: 'Hầm Hoàng Liên',
            status: 'ongoing',
            type: 'tunnel',
            ppp: false,
            start: '19/12/2025',
            budget: '3.300 Tỷ VNĐ',
            location: 'Lào Cai-Lai Châu',
            desc: 'Dự án hầm đường bộ qua đèo Hoàng Liên, kết nối Lào Cai và Lai Châu, đã chính thức được khởi công vào ngày 19/12/2025. Công trình có tổng mức đầu tư 3.300 tỷ đồng, dự kiến hoàn thành vào năm 2027, giúp rút ngắn thời gian di chuyển giữa hai tỉnh từ gần 2 giờ xuống còn 11 phút. ',
            img: 'images/Ham/8.Hầm Hoàng Liên.png',
            x: 24.2, y: 6.7,
            extra: [
                { label: 'Thời gian di chuyển', value: '11 phút' }
            ]
        },
        {
            id: 'p9',
            name: 'Cao tốc Hà Giang-Tuyên Quang',
            status: 'ongoing',
            type: 'highway',
            ppp: false,
            start: '06/2023',
            end: '',
            budget: '',
            location: 'Tuyên Quang - Hà Giang',
            desc: 'Dự án cao tốc Tuyên Quang - Hà Giang (giai đoạn 1) đã chính thức được khởi công vào tháng 6/2023. Tuyến cao tốc này nhằm kết nối tỉnh Hà Giang với cao tốc Tuyên Quang - Phú Thọ và hệ thống đường cao tốc quốc gia, góp phần phát triển kinh tế-xã hội vùng trung du và miền núi phía Bắc. ',
            img: 'images/CaoToc/4.1Hà Giang – Tuyên Quang.jpg',
            x: 29.2, y: 6.6,
        },
        {
            id: 'p10',
            name: 'Cao tốc Chợ Mới-Bắc Kạn',
            status: 'ongoing',
            type: 'highway',
            ppp: false,
            start: '15/03/2025',
            end: '',
            budget: '',
            location: 'Cao tốc Thái Nguyên - Chợ Mới-Cao tốc Bắc Kạn - Cao Bằng',
            desc: 'Tuyến Chợ Mới - Bắc Kạn, tỉnh Bắc Kạn, có điểm đầu kết nối cao tốc Thái Nguyên - Chợ Mới, huyện Chợ Mới; điểm cuối nối cao tốc Bắc Kạn - Cao Bằng, TP Bắc Kạn. Trong đó đoạn cao tốc dài 28,4 km, đoạn kết nối với đường Bắc Kạn - hồ Ba Bể dài 0,4 km. ',
            img: 'images/CaoToc/5.Chợ Mới – Bắc Kạn.webp',
            x: 27.1, y: 11.3,
            extra: [
                { label: 'Chiều dài cao tốc', value: '28.4 km' }
            ]
        },
        {
            id: 'p11',
            name: 'Cao tốc Mai Sơn-Quốc Lộ 45',
            status: 'completed',
            type: 'highway',
            ppp: false,
            start: '30/09/2020',
            end: '29/04/2023',
            budget: '~ 12.111 – 12.343 tỷ đồng ',
            location: 'Ninh Bình - Thanh Hóa',
            desc: 'Đường cao tốc Mai Sơn – Quốc lộ 45 (ký hiệu toàn tuyến là CT.01) là một đoạn đường cao tốc thuộc hệ thống đường cao tốc Bắc – Nam phía Đông qua địa phận hai tỉnh Ninh Bình và Thanh Hóa.',
            img: 'images/CaoToc/6.3Mai Sơn – Quốc lộ 45.webp',
            x: 31.9, y: 22.1,
            extra: [
                { label: 'Tổng chiều dài', value: '63.37 km' },
            ]
        },
        {
            id: 'p12',
            name: 'Cao tốc Nghi Sơn-Diễn Châu',
            status: 'completed',
            type: 'highway',
            ppp: false,
            start: '07/2021',
            end: '09/2023',
            budget: '7,293 tỷ VNĐ',
            location: 'Bình Định – Phú Yên',
            desc: 'Đường cao tốc Nghi Sơn – Diễn Châu (ký hiệu toàn tuyến là CT.01) là một đoạn đường cao tốc thuộc hệ thống đường cao tốc Bắc – Nam phía Đông qua địa phận hai tỉnh Thanh Hóa và Nghệ An.',
            img: 'images/CaoToc/7.Nghi Sơn – Diễn Châu.jpg',
            x: 30.5, y: 26.4,
            extra: [
                { label: 'Tổng chiều dài', value: '~ 50 km' },
            ]
        },
        {
            id: 'p13',
            name: 'Hầm Đường Sắt Khe Nét',
            status: 'ongoing',
            type: 'tunnel',
            ppp: false,
            start: '22/3/2025',
            end: '12/2025',
            budget: '~ 2000 tỷ VNĐ',
            location: 'Huyện Tuyên Hóa, tỉnh Quảng Bình',
            desc: 'Nằm trên tuyến đường sắt Bắc – Nam. Đây là một trong những điểm nghẽn lớn về năng lực khai thác trên tuyến đường sắt Bắc – Nam do hầm cũ nhỏ và độ dốc lớn ',
            img: 'images/Ham/7.Hầm Khe Nét.jpg',
            x: 34.1, y: 34.3,
            extra: [

            ]
        },
        {
            id: 'p14',
            name: 'Cao tốc Cam Lộ-La Sơn',
            status: 'completed',
            type: 'highway',
            ppp: false,
            start: '16/9/2019',
            end: '31/12/2022',
            budget: '~ 7.700 tỷ VNĐ',
            location: 'Quảng Trị - Thừa Thiên Huế',
            desc: 'Đường cao tốc Cam Lộ – La Sơn (ký hiệu toàn tuyến là CT.01 và CT.02) là một đoạn đường cao tốc thuộc hệ thống đường cao tốc Bắc – Nam phía Đông và đường cao tốc Bắc – Nam phía Tây qua địa phận tỉnh Quảng Trị và thành phố Huế',
            img: 'images/CaoToc/8.1Cam Lộ – La Sơn.jpg',
            x: 43.1, y: 43,
            extra: [
                { label: 'Tổng chiều dài', value: '98 km' },
            ]
        },
        {
            id: 'p15',
            name: 'Cao tốc Quãng Ngãi-Hoài Nhơn',
            status: 'ongoing',
            type: 'highway',
            ppp: false,
            start: '01/01/2023',
            end: '19/12/2025',
            budget: '20.469 tỷ VNĐ',
            location: ' Quảng Ngãi – Bình Định',
            desc: 'Đường cao tốc Quảng Ngãi – Hoài Nhơn (ký hiệu toàn tuyến là CT.01) là một đoạn đường cao tốc thuộc hệ thống đường cao tốc Bắc – Nam phía Đông qua địa phận hai tỉnh Quảng Ngãi và Gia Lai. ',
            img: 'images/CaoToc/9.1Quảng Ngãi – Hoài Nhơn.jpg',
            x: 52.3, y: 54.3,
            extra: [
                { label: 'Tổng chiều dài', value: '88 km' },
            ]
        },
        {
            id: 'p16',
            name: 'Cao tốc Chí Thạnh-Vân Phong',
            status: 'ongoing',
            type: 'highway',
            ppp: false,
            start: '1/1/2023',
            end: '',
            budget: '10.700 tỷ VNĐ',
            location: 'Phú Yên – Khánh Hòa',
            desc: 'Đường cao tốc Chí Thạnh – Vân Phong (ký hiệu toàn tuyến là CT.01) là một đoạn đường cao tốc thuộc hệ thống đường cao tốc Bắc – Nam phía Đông qua địa phận tỉnh Đắk Lắk.',
            img: 'images/CaoToc/10.Chí Thạnh – Vân Phong.jpg',
            x: 53.7, y: 64,
            extra: [
                { label: 'Tổng chiều dài', value: '48 km' },
            ]
        },
        {
            id: 'p17',
            name: 'Cao tốc Khánh Hòa-Buôn Ma Thuột',
            status: 'ongoing',
            type: 'highway',
            ppp: false,
            start: '18/06/2023',
            end: '',
            budget: '21.935 tỷ VNĐ',
            location: 'Khánh Hòa – Đăk Lăk',
            desc: 'Thuộc dự án cao tốc trục Đông – Tây kết nối Tây Nguyên với duyên hải Nam Trung Bộ. Đường cao tốc Khánh Hòa – Buôn Ma Thuột (ký hiệu toàn tuyến là CT.24, hay còn gọi là đường cao tốc Khánh Hòa – Đắk Lắk) là một đoạn đường cao tốc thuộc hệ thống đường cao tốc Việt Nam kết nối khu vực Tây Nguyên với những khu vực lân cận, nối liền 2 tỉnh Khánh Hòa và Đắk Lắk.',
            img: 'images/CaoToc/11.Khánh Hòa – Buôn Ma Thuột.webp',
            x: 45.9, y: 64.8,
            extra: [
                { label: 'Tổng chiều dài', value: '117,5 km' },
            ]
        },
        {
            id: 'p18',
            name: 'Dự án nâng cấp mở rộng Đèo Prenn',
            status: 'completed',
            type: 'pass',
            ppp: false,
            start: '02/2023',
            end: '01/2024',
            budget: '553 tỷ VNĐ',
            location: 'Thành phố Đà Lạt, tỉnh Lâm Đồng',
            desc: 'Đèo Prenn là tuyến cửa ngõ kết nối thành phố Đà Lạt với sân bay Liên Khương, cao tốc Dầu Giây - Liên Khương, là đường giao thông huyết mạch đi về TP. Hồ Chí Minh và các tỉnh phía Nam. Tuyến đường đi qua khu vực địa hình đồi núi cao, đường hẹp và nhiều đoạn tuyến khá quanh co, ảnh hưởng đến tầm nhìn của người tham gia giao thông gây mất an toàn, lưu lượng giao thông trên tuyến rất lớn và thường xuyên xảy ra ùn tắc. Việc mở rộng tuyến đường có ý nghĩa quan trọng trong việc đảm bảo an toàn giao thông, đồng thời mở ra nhiều cơ hội thúc đẩy phát triển giao thương kinh tế, du lịch cho địa phương.',
            img: 'images/CaoToc/Nâng cấp mở rộng đèo Prenn2.jpg',
            x: 41.3, y: 73.5,
            extra: [
                { label: 'Tổng chiều dài', value: '7,37 km' },
            ]
        },
        {
            id: 'p19',
            name: 'Đường Hồ Chí Minh đoạn Chơn Thành–Đức Hòa',
            status: 'ongoing',
            type: 'road',
            ppp: false,
            start: '2025',
            end: '',
            budget: '681 tỷ VNĐ',
            location: 'Đoạn Km10+000 – Km41+150',
            desc: 'Chơn Thành - Đức Hòa là thành phần của dự án Đầu tư Xây dựng đường Hồ Chí Minh, đi qua 4 tỉnh Bình Phước, Bình Dương, Tây Ninh, và Long An. Dự án được chia làm 3 gói thầu gồm XL1, XL2 và XL3. Tập đoàn Đèo Cả là nhà thầu thực hiện gói XL1',
            img: 'images/DuongBo/4.1Đường Hồ Chí Minh (đoạn Chơn Thành – Đức Hòa).webp',
            x: 37.3, y: 74.5,
            extra: [
                { label: 'Gói thầu', value: 'XL1: Thi công xây dựng đoạn Km10+000 – Km41+150 (bao gồm cầu Kênh Phước Hòa, cầu Cây Trường, cầu Bà Tứ, cầu Thị Tính, cầu Suối Tre, cầu Thanh An).' },
            ]
        },
        {
            id: 'p20',
            name: 'Dự án đường Vành Đai 3',
            status: 'ongoing',
            type: 'road',
            ppp: false,
            start: '31/05/2024',
            end: '',
            budget: '1831 tỷ VNĐ',
            location: 'Nút giao Tân Vạn',
            desc: 'Tập đoàn Tập đoàn Đèo Cả không đầu tư toàn bộ dự án, mà đứng đầu liên danh nhà thầu thi công một số gói thầu quan trọng của tuyến. ',
            img: 'images/DuongBo/5.1Vành đai 3 TP.HCM.jpg',
            x: 37.4, y: 75.5,
            extra: [
                { label: 'Gói thầu', value: 'XL1: thi công nút giao Tân Vạn' },
            ]
        },
        {
            id: 'p21',
            name: 'Dự án đường Vành Đai 4',
            status: 'ongoing',
            type: 'road',
            ppp: true,
            start: '06/2025',
            end: '',
            budget: '11.743 tỷ VNĐ',
            location: 'Từ Cầu Thủ Biên đến sông Sài Gòn ',
            desc: 'Đây là một phần của tuyến Vành đai 4 TP.HCM dài hơn 207 km, kết nối các địa phương: TP. Hồ Chí Minh – Bình Dương – Đồng Nai – Long An – Bà Rịa Vũng Tàu. Riêng đoạn do Tập đoàn Đèo Cả tham gia đầu tư nằm trên địa bàn Bình Dương. ',
            img: 'images/DuongBo/6.1Vành đai 4 TP.HCM.jpg',
            x: 38.4, y: 74.5,
            extra: [
                { label: 'Tổng chiều dài', value: '48 km' },
                { label: 'Hình thức', value: 'BOT (PPP)' },
                { label: 'Đi qua', value: 'TP Tân Uyên – TP Bến Cát – Huyện Bắc Tân Uyên' },
            ]
        },
        {
            id: 'p22',
            name: 'Cầu Mỹ Thuận 2',
            status: 'completed',
            type: 'bridge',
            ppp: false,
            start: '02/2020',
            end: '24/12/2023',
            budget: '5003 tỷ VNĐ',
            location: 'Nằm trên tuyến Cao Tốc Bắc – Nam phía đông',
            desc: 'Cầu Mỹ Thuận 2 là một cây cầu bắc qua sông Tiền thuộc hệ thống đường cao tốc Bắc – Nam phía Đông, nối liền hai tỉnh Đồng Tháp và Vĩnh Long, Việt Nam.',
            img: 'images/Cau/4.1Cầu Mỹ Thuận 2.jpg',
            x: 34.3, y: 80,
            extra: [
                { label: 'Hình thức', value: 'Đầu tư công' },
            ]
        },
        {
            id: 'p23',
            name: 'Cao tốc Mỹ Thuận–Cần Thơ',
            status: 'completed',
            type: 'highway',
            ppp: false,
            start: '01/2021',
            end: '12/2023',
            budget: '4826 tỷ VNĐ',
            location: 'Vĩnh Long – Cần Thơ',
            desc: 'Đường cao tốc Mỹ Thuận – Cần Thơ (ký hiệu toàn tuyến là CT.01) là một đoạn đường cao tốc thuộc hệ thống đường cao tốc Bắc – Nam phía Đông qua địa phận hai tỉnh Vĩnh Long và Đồng Tháp. ',
            img: 'images/CaoToc/18.Mỹ Thuận – Cần Thơ.jpg',
            x: 34.8, y: 80.5,
            extra: [
                { label: 'Tổng chiều dài', value: '23 km' },
                { label: 'Điểm đầu', value: 'kết nối cao tốc Trung Lương – Mỹ Thuận ' },
                { label: 'Điểm cuối', value: 'nút giao Chà Và ( kết nối vào thành phố cần thơ)' },
                { label: 'Hình thức', value: 'Đầu tư công' },
            ]
        },
        {
            id: 'p24',
            name: 'Cầu Đại Ngãi',
            status: 'ongoing',
            type: 'bridge',
            ppp: false,
            start: '15/10/2023',
            end: '',
            budget: '7962 tỷ VNĐ',
            location: 'Trà Vinh -Sóc Trăng',
            desc: 'Công trình nằm trên Quốc lộ 60, có vai trò kết nối các tỉnh ven biển Đồng bằng sông Cửu Long và áp lực cho tuyến quốc lộ 1. ',
            img: 'images/Cau/5.Cầu Đại Ngãi.jpg',
            x: 34.1, y: 83.3,
            extra: [

            ]
        },
        {
            id: 'p25',
            name: 'Cao tốc Đồng Đăng-Trà Lĩnh',
            status: 'ongoing',
            type: 'highway',
            ppp: false,
            start: '01/01/2024',
            end: '',
            budget: '14.114 tỷ VNĐ',
            location: 'Lạng Sơn – Cao Bằng',
            desc: 'Tuyến cao tốc này kết nối cửa khẩu Đồng Đăng với cửa khẩu Trà Lĩnh, tạo trục giao thông quan trọng giữa Việt Nam và Trung Quốc, thúc đẩy giao thương khu vực biên giới. ',
            img: 'images/CaoToc/2.2Đồng Đăng – Trà Lĩnh.jpg',
            x: 34.1, y: 83.3,
            extra: [

            ]
        },
        {
            id: 'p26',
            name: 'Cao tốc Bắc Giang-Lạng Sơn',
            status: 'completed',
            type: '',
            ppp: true,
            start: '2015',
            end: '30/9/2019',
            budget: '12.188 tỷ VNĐ',
            location: 'Bình Định – Phú Yên',
            desc: 'Tuyến cao tốc là một phần quan trọng của hành lang giao thông kết nối Hà Nội – Lạng Sơn – cửa khẩu Trung Quốc, thúc đẩy giao thương và phát triển kinh tế vùng Đông Bắc. ',
            img: 'images/CaoToc/3.2 Bắc Giang - Lạng Sơn.jpg',
            x: 37.1, y: 9.7,
            extra: [
                { label: 'Hình thức đầu tư', value: 'PPP-BOT' },
            ]
        },
        {
            id: 'p27',
            name: 'Cầu Tình Yêu',
            status: 'completed',
            type: 'bridge',
            ppp: false,
            start: '',
            end: '2022',
            budget: '2100 tỷ VNĐ',
            location: 'Khu vực Bãi Cháy, thuộc Hạ Long, Quảng Ninh',
            desc: 'Nằm trong quần thể du lịch ven Vịnh Hạ Long. Đây là cầu đi bộ phục vụ du lịch và cảnh quan, tạo điểm check-in cho du khách khi đến Hạ Long. ',
            img: 'images/Cau/1.Cầu Tình Yêu.jpg',
            x: 45.3, y: 13.3,
            extra: [
                { label: 'Tổng chiều dài', value: '4 km' },
            ]
        },
        {
            id: 'p28',
            name: 'Cầu Bình Minh',
            status: 'completed',
            type: 'bridge',
            ppp: false,
            start: '2021',
            end: '2024',
            budget: '1.402 tỷ VNĐ',
            location: 'thành phố Hạ Long, tỉnh Quảng Ninh',
            desc: 'Cây cầu giúp kết nối hai bờ vịnh Cửa Lục, góp phần hoàn thiện mạng lưới giao thông và phát triển đô thị tại Hạ Long. ',
            img: 'images/Cau/2.1Cầu Bình Minh.jpg',
            x: 45, y: 14,
            extra: [
                { label: 'Tên gọi khác', value: 'Cầu Cửa Lục' },
            ]
        },
        {
            id: 'p29',
            name: 'Hầm Bao Biển',
            status: 'completed',
            type: 'tunnel',
            ppp: false,
            start: '2019',
            end: ' 2022',
            budget: '2290 tỷ VNĐ',
            location: 'thành phố Hạ Long, tỉnh Quảng Ninh',
            desc: 'Hầm nằm trên tuyến đường bao biển Hạ Long – Cẩm Phả, chạy dọc bờ Vịnh Hạ Long. Đây là hầm đường bộ xuyên núi ven biển, giúp tuyến đường bao biển chạy liên tục qua khu vực núi đá ven vịnh. Tập đoàn Đèo Cả phụ trách: thực hiện thi công hầm, quảng trường hầm và hệ thống điện, PCCC trong hầm, chiếu sáng,….',
            img: 'images/Ham/6.Hầm Bao Biên.jpg',
            x: 43.4, y: 15,
            extra: [

            ]
        },
        {
            id: 'p30',
            name: 'Đường Tây Thăng Long',
            status: 'ongoing',
            type: 'road',
            ppp: false,
            start: '15/1/2025',
            end: '',
            budget: '',
            location: 'Hà Nội',
            desc: 'Đây là trục giao thông quan trọng ở phía Tây Hà Nội, giúp kết nối trung tâm thành phố với các khu đô thị và khu công nghiệp phía Tây. Đây là trục giao thông quan trọng ở phía Tây Hà Nội, giúp kết nối trung tâm thành phố với các khu đô thị và khu công nghiệp phía Tây. ',
            img: 'images/DuongBo/1.1 Đường Tây Thăng Long.jpg',
            x: 33.5, y: 14.5,
            extra: [
                { label: 'Các hạng mục', value: ' thi công nền đường và mặt đường, hệ thống cầu trên tuyến hạ tầng kỹ thuật và an toàn giao thông. ' },
            ]
        },
        {
            id: 'p31',
            name: 'Cầu Ngọc Hồi',
            status: 'proposed',
            type: 'bridge',
            ppp: false,
            start: '26/09/2015',
            end: '15/01/2019',
            budget: '8235 tỷ VNĐ',
            location: 'Bình Định – Phú Yên',
            desc: 'Dự án đầu tư xây dựng cầu Ngọc Hồi và đường dẫn hai đầu cầu là công trình giao thông trọng điểm thuộc nhóm A, kết nối khu vực Thanh Trì (Hà Nội) với khu vực Văn Giang (Hưng Yên), góp phần tăng cường liên kết vùng và phát triển kinh tế - xã hội khu vực Nam Hà Nội và các tỉnh lân cận. Liên danh Tập đoàn Đèo Cả thực hiện thi công Gói thầu 07/TP3-EPC bao gồm thiết kế, cung cấp vật tư, thiết bị và xây lắp công trình (bao gồm khảo sát, BIM). Cầu Ngọc Hồi khi hoàn thành sẽ góp phần phân bổ lưu lượng giao thông, giảm áp lực qua khu vực trung tâm, hạn chế ùn tắc và nâng cao năng lực lưu thông, đồng thời thúc đẩy phát triển kinh tế, văn hóa, du lịch và đô thị hóa khu vực đôi bờ sông Hồng. ',
            img: 'images/Cau/3.1Cầu Ngọc Hồi.jpg',
            x: 34, y: 15,
            extra: [
                { label: 'Tổng chiều dài', value: '7,5 km' },
            ]
        },
        {
            id: 'p32',
            name: 'Cao Tốc Hòa Bình-Mộc Châu',
            status: 'ongoing',
            type: 'highway',
            ppp: false,
            start: '',
            end: '',
            budget: '9.997 tỷ VNĐ',
            location: 'tỉnh Hòa Bình',
            desc: 'Dự án này có vai trò kết nối tuyến cao tốc Hòa Bình - Mộc Châu (tỉnh Sơn La), tạo tiền đề hoàn thiện đồng bộ toàn tuyến cao tốc Hòa Bình - Sơn La - Điện Biên, nằm trong quy hoạch mạng lưới đường bộ giai đoạn 2021 - 2030, tầm nhìn đến năm 2050 đã được Thủ tướng Chính phủ phê duyệt. Tuyến đường cao tốc cũng góp phần hình thành đường giao thông liên vùng Sơn La, các tỉnh Tây Bắc - Hà Nội, Hòa Bình, Phú Thọ, các tỉnh vùng núi phía Bắc.',
            img: 'images/CaoToc/Hòa Bình – Mộc Châu.webp',
            x: 29.8, y: 14.9,
            extra: [
                { label: 'Gói thầu', value: 'XL02' },
            ]
        },
        {
            id: 'p33',
            name: 'Hầm Phú Gia-Phước Tượng',
            status: 'completed',
            type: 'tunnel',
            ppp: true,
            start: '05/2014',
            end: '06/2016',
            budget: '1.842 tỷ VNĐ',
            location: 'tỉnh Thừa Thiên Huế',
            desc: 'Hầm đường bộ Phước Tượng - Phú Gia nằm trên Quốc lộ 1, đoạn qua huyện Phúc Lộc, tỉnh Thừa Thiên Huế. Công trình có ý nghĩa lớn trong việc kết nối 2 trung tâm kinh tế - văn hóa lớn, có tốc độ phát triển cao của vùng kinh tế trọng điểm miền Trung là TP. Huế và TP. Đà Nẵng; đồng thời giải quyết tốt vấn đề mất an toàn giao thông trên đoạn tuyến qua đoạn quốc lộ 1 huyết mạch này. ',
            img: 'images/Ham/5.2Hầm Phú Gia – Phước Tượng.jpg',
            x: 45.7, y: 45,
            extra: [
                { label: 'Chiều dài hầm Phước Tượng', value: '0.375 km' },
                { label: 'Chiều dài hầm Phú Gia', value: '0.447 km' },
            ]
        },
        {
            id: 'p34',
            name: 'Đường ven biển Liên Chiểu',
            status: 'ongoing',
            type: 'road',
            ppp: false,
            start: '9/2023',
            end: '2025',
            budget: '1.203 tỷ VNĐ',
            location: 'Liên Chiểu',
            desc: 'Đường ven biển nối Cảng Liên Chiểu có điểm đầu khớp nối với đường ngoài cảng Liên Chiểu',
            img: 'images/DuongBo/2.1Đường ven biển Liên Chiểu.png',
            x: 47.1, y: 45.9,
            extra: [
                { label: 'Tổng chiều dài', value: '3 km' },
            ]
        },
        {
            id: 'p35',
            name: 'Đường bao biển tỉnh Bình Định',
            status: 'ongoing',
            type: 'road',
            ppp: false,
            start: '26/09/2015',
            end: '15/01/2019',
            budget: '4.627 tỷ VNĐ',
            location: 'Bình Định – Phú Yên',
            desc: 'Tuyến đường sắt tốc độ cao Bắc – Nam với vận tốc thiết kế 350 km/h, rút ngắn thời gian di chuyển Hà Nội – TP.HCM xuống còn khoảng 5 tiếng rưỡi. ',
            img: 'https://cdn.tgdd.vn/Files/2023/11/30/1558082/duong-sat-toc-do-cao-bac-nam-1.jpg',
            x: 53.2, y: 60.3,
            extra: [
                { label: 'Tổng chiều dài', value: '1.541 km' },
                { label: 'Vận tốc thiết kế', value: '350 km/h' },
                { label: 'Số ga', value: '23 ga' }
            ]
        },
        {
            id: 'p36',
            name: 'Hầm Cổ Mã',
            status: 'completed',
            type: 'tunnel',
            ppp: true,
            start: '18/11/2012',
            end: '9.2017',
            budget: '',
            location: 'Bình Định – Phú Yên',
            desc: 'Hầm đường bộ Đèo Cả là công trình giao thông trọng điểm Quốc gia, được Bộ Xây dựng công nhận là một trong 5 công trình tiêu biểu Quốc gia nhân kỷ niệm 60 năm ngày truyền thống ngành Xây dựng Việt Nam. ',
            img: 'images/Ham/2.1Hầm Cổ Mã.webp',
            x: 54, y: 65.6,
            extra: [
                { label: 'Tổng chiều dài', value: '13,190 km' },
                { label: 'Vận tốc thiết kế', value: '80 km/h' },
                { label: 'Thời gian phương tiện lưu thông', value: '10 Phút' },
            ]
        },
        {
            id: 'p36',
            name: 'Cao tốc TP. HỒ CHÍ MINH - THỦ DẦU MỘT- CHƠN THÀNH',
            status: 'ongoing',
            type: 'highway',
            ppp: true,
            start: '2024 – 2025',
            end: '',
            budget: '~ 36.000 – 38.000 tỷ VNĐ',
            location: 'TP.HCM – Bình Dương – Bình Phước',
            desc: 'Tuyến cao tốc này kết nối vùng Đông Nam Bộ với Tây Nguyên, đồng thời tạo trục giao thông quan trọng giữa TP.HCM – Bình Dương – Bình Phước. Vai trò dự kiến của Đèo Cả: tham gia đầu tư vốn, thi công xây dựng, quản lý khai thác sau khi hoàn thành  ',
            img: 'images/CaoToc/13.1TP.HCM – Thủ Dầu Một – Chơn Thành.jpg',
            x: 40.5, y: 71.9,
            extra: [
                { label: 'Hình thức', value: 'PPP-BOT'}
            ]
        },
        {
            id: 'p37',
            name: 'Cao tốc TP. HỒ CHÍ MINH - LONG THÀNH',
            status: 'ongoing',
            type: 'highway',
            ppp: false,
            start: '2025-2027',
            end: '',
            budget: '5.573 tỷ VNĐ',
            location: 'TP Hồ Chí Minh – Long Thành',
            desc: 'Dự án mở rộng đoạn cao tốc TP Hồ Chí Minh – Long Thành được khẩn cấp triển khai nhằm hoàn thiện tuyến TP. Hồ Chí Minh – Long Thành – Dầu Giây, đáp ứng nhu cầu vận tải và tăng cường kết nối giữa TP Hồ Chí Minh với Cảng hàng không quốc tế Long Thành. Dự án nhằm mở rộng đoạn cao tốc TP.HCM - Long Thành hiện hữu từ 4 làn xe lên 8 - 10 làn xe tuỳ đoạn.',
            img: 'images/CaoToc/14.TP.HCM – Long Thành.jpg',
            x: 40, y: 74.5,
            extra: [
                { label: 'Vận tốc thiết kế', value: '120 km/h' },
            ]
        },
        {
            id: 'p38',
            name: 'Cao tốc Cam Lâm-Vĩnh Hảo',
            status: 'ongoing',
            type: '',
            ppp: true,
            start: '26/09/2015',
            end: '15/01/2019',
            budget: '67,34 tỷ VNĐ',
            location: 'Bình Định – Phú Yên',
            desc: 'Đây là một đoạn thuộc tuyến cao tốc Cao tốc Bắc – Nam phía Đông, kết nối khu vực Nam Trung Bộ ',
            img: 'images/CaoToc/15.1Cam Lâm – Vĩnh Hảo.jpg',
            x: 52, y: 72.7,
            extra: [
                { label: 'Tổng chiều dài', value: '1.541 km' },
                { label: 'Vận tốc thiết kế', value: '350 km/h' },
                { label: 'Số ga', value: '23 ga' }
            ]
        },
        {
            id: 'p39',
            name: 'CAO TỐC TP. HỒ CHÍ MINH TRUNG LƯƠNG - MỸ THUẬN (GIAI ĐOẠN 2)',
            status: 'proposed',
            type: '',
            ppp: true,
            start: '26/09/2015',
            end: '15/01/2019',
            budget: '67,34 tỷ VNĐ',
            location: 'Bình Định – Phú Yên',
            desc: 'Đây là tuyến cao tốc quan trọng kết nối TP.HCM với khu vực Đồng bằng sông Cửu Long. ',
            img: 'images/CaoToc/17.Trung Lương – Mỹ Thuận (giai đoạn 2).jpg',
            x: 36.2, y: 80.5,
            extra: [
                { label: 'Tổng chiều dài', value: '1.541 km' },
                { label: 'Vận tốc thiết kế', value: '350 km/h' },
                { label: 'Số ga', value: '23 ga' }
            ]
        },
        {
            id: 'p40',
            name: 'CAO TỐC TRUNG LƯƠNG - MỸ THUẬN',
            status: 'completed',
            type: '',
            ppp: true,
            start: '26/09/2015',
            end: '15/01/2019',
            budget: '67,34 tỷ VNĐ',
            location: 'Bình Định – Phú Yên',
            desc: 'Cao tốc Trung Lương - Mỹ Thuận hoàn thành sẽ rút ngắn thời gian di chuyển từ Thành phố Hồ Chí Minh đến các tỉnh vùng đồng bằng sông Cửu Long, cũng như giải quyết tình trạng quá tải cho Quốc lộ 1A.  ',
            img: 'images/CaoToc/16.1Trung Lương – Mỹ Thuận.webp',
            x: 36, y: 80.5,
            extra: [
                { label: 'Tổng chiều dài', value: '1.541 km' },
                { label: 'Vận tốc thiết kế', value: '350 km/h' },
                { label: 'Số ga', value: '23 ga' }
            ]
        },
    ]
};

function loadDB() {
    const saved = localStorage.getItem('vn_projects_db');
    if (saved) {
        try { DB = JSON.parse(saved); } catch (e) {}
    }
}

function saveDB() {
    localStorage.setItem('vn_projects_db', JSON.stringify(DB));
}

function getStatusLabel(s) {
    return {
        completed: 'Đã hoàn thành',
        ongoing:   'Đang thực hiện',
        proposed:  'Đang nghiên cứu'
    }[s] || s;
}

function getTypeLabel(t) {
    return {
        tunnel:  'Hầm đường bộ',
        highway: 'Cao tốc',
        railway: 'Đường sắt',
        airport: 'Sân bay',
        bridge:  'Cầu',
        road:    'Đường bộ',
        pass:    'Đèo'
    }[t] || '';
}

function renderMarkers() {
    const container = document.getElementById('markers-container');
    container.innerHTML = '';

    document.getElementById('stat-completed').textContent = DB.projects.filter(p => p.status === 'completed').length;
    document.getElementById('stat-ongoing').textContent   = DB.projects.filter(p => p.status === 'ongoing').length;
    document.getElementById('stat-proposed').textContent  = DB.projects.filter(p => p.status === 'proposed').length;

    DB.projects.forEach(proj => {
        const el = document.createElement('div');
        el.className = `marker ${proj.status}`;
        el.style.left = proj.x + '%';
        el.style.top  = proj.y + '%';
        el.dataset.id = proj.id;

        el.innerHTML = `
      <div class="marker-pin">
        ${proj.ppp ? '<span class="ppp-badge">★</span>' : ''}
      </div>
    `;

        el.addEventListener('mouseenter', (e) => showTooltip(e, proj));
        el.addEventListener('mousemove',  (e) => moveTooltip(e));
        el.addEventListener('mouseleave', hideTooltip);
        el.addEventListener('click', (e) => { e.stopPropagation(); showDetail(proj); });

        container.appendChild(el);
    });
}

const tooltip = document.getElementById('tooltip');

function showTooltip(e, proj) {
    document.getElementById('tooltip-img-wrapper').innerHTML = '';
    document.getElementById('tooltip-name').textContent = proj.name;
    document.getElementById('tooltip-status').innerHTML = `
    <span class="tooltip-status ${proj.status}">
      ● ${getStatusLabel(proj.status)}${proj.ppp ? ' · ★ PPP' : ''}
    </span>
  `;
    tooltip.classList.add('visible');
    moveTooltip(e);
}

function moveTooltip(e) {
    const x  = e.clientX + 14;
    const y  = e.clientY - 60;
    const tw = 220, th = 180;
    const fx = (x + tw > window.innerWidth)  ? e.clientX - tw - 14 : x;
    const fy = (y + th > window.innerHeight) ? window.innerHeight - th - 10 : Math.max(10, y);
    tooltip.style.left = fx + 'px';
    tooltip.style.top  = fy + 'px';
}

function hideTooltip() {
    tooltip.classList.remove('visible');
}

let currentProjId = null;

function buildAccordion(proj) {
    // Gom tất cả các trường có dữ liệu thành mảng rows
    const rows = [];

    if (proj.location) rows.push({ key: ' Địa điểm',    val: proj.location, gold: false });
    if (proj.budget)   rows.push({ key: ' Ngân sách',    val: proj.budget,   gold: true  });
    if (proj.start)    rows.push({ key: ' Khởi công',    val: proj.start,    gold: false });
    if (proj.end)      rows.push({ key: ' Hoàn thành',   val: proj.end,      gold: false });

    // Thêm các trường extra tùy chỉnh
    (proj.extra || []).forEach(f => {
        rows.push({ key: f.label, val: f.value, gold: false });
    });

    // Nếu không có thông tin gì thì không render
    if (rows.length === 0) return '';

    const rowsHTML = rows.map(r => `
    <div class="accordion-row">
      <span class="accordion-key">${r.key}</span>
      <span class="accordion-val ${r.gold ? 'gold' : ''}">${r.val}</span>
    </div>
  `).join('');

    return `
    <div class="accordion" id="accordion-detail"
         onclick="toggleAccordion(this)">
      <div class="accordion-header">
        <span class="accordion-label"> Thông tin chi tiết </span>
        <span class="accordion-arrow">▼</span>
      </div>
      <div class="accordion-body">
        <div class="accordion-text">
          ${rowsHTML}
        </div>
      </div>
    </div>
  `;
}

function toggleAccordion(el) {
    el.classList.toggle('open');
}

function showDetail(proj) {
    currentProjId = proj.id;

    const extraHTML = (proj.extra || []).map(f => `
    <div class="info-card">
      <div class="info-label">${f.label}</div>
      <div class="info-value">${f.value}</div>
    </div>
  `).join('');

    document.getElementById('panelInner').innerHTML = `
    <div class="panel-hero">
      ${proj.img
        ? `<img class="panel-hero-img" src="${proj.img}" onerror="this.style.display='none';this.nextElementSibling.style.display='flex'">`
        : ''
    }
      <div class="panel-hero-placeholder" ${proj.img ? 'style="display:none"' : ''}>🏗</div>
      <div class="panel-hero-overlay"></div>
      <button class="panel-close" onclick="closeDetail()">✕</button>
    </div>
    <div class="panel-content">
      <div class="panel-badges">
        <span class="badge ${proj.status}">${getStatusLabel(proj.status)}</span>
        ${proj.ppp ? '<span class="badge ppp">★ Đối tác Công tư (PPP)</span>' : ''}
      </div>
      <h2 class="panel-title">${proj.name}</h2>
      ${proj.desc ? `<p class="panel-desc">${proj.desc}</p>` : ''}
      ${buildAccordion(proj)}
    </div>
  `;

    document.getElementById('detailPanel').classList.add('open');
}

function closeDetail() {
    document.getElementById('detailPanel').classList.remove('open');
    currentProjId = null;
    document.querySelectorAll('.marker').forEach(m => m.classList.remove('selected'));
}

document.getElementById('mapArea').addEventListener('click', (e) => {
    if (!e.target.closest('.marker')) closeDetail();
});

setTimeout(() => {
    const el = document.getElementById('mapInstruction');
    el.classList.add('visible');
    setTimeout(() => el.classList.remove('visible'), 4000);
}, 1500);


document.getElementById('mapArea').addEventListener('click', function (e) {
    if (!placingMarker) return;
    const rect = document.getElementById('map-container').getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width  * 100).toFixed(1);
    const y = ((e.clientY - rect.top)  / rect.height * 100).toFixed(1);

    stopPlaceMarker();
    openAdmin();

    document.getElementById('project-list-view').style.display = 'none';
    document.getElementById('project-form').style.display = '';
    document.getElementById('f-x').value = x;
    document.getElementById('f-y').value = y;
    showNotif(`📍 Đã chọn vị trí: X=${x}%, Y=${y}%`, 'success');
});


function showNotif(msg, type = 'success') {
    const n = document.getElementById('notif');
    n.textContent = msg;
    n.className = `notif ${type} show`;
    clearTimeout(n._t);
    n._t = setTimeout(() => n.classList.remove('show'), 2800);
}

// DEBUG: TEST TỌA ĐỘ MARKER (xóa khi dùng thật)
/*
const coordHUD = document.createElement('div');
coordHUD.style.cssText = `
  position: fixed;
  bottom: 70px;
  left: 50%;
  transform: translateX(-50%);
  background: rgba(10,14,26,0.95);
  border: 1px solid #1a7fff;
  border-radius: 8px;
  padding: 8px 18px;
  font-size: 13px;
  font-weight: 600;
  color: #e8eaf0;
  z-index: 99999;
  pointer-events: none;
  display: none;
  gap: 12px;
  align-items: center;
`;
coordHUD.innerHTML = `
  <span style="color:#1a7fff">🎯 DEBUG</span>
  &nbsp; X: <span id="dbg-x" style="color:#f1c40f">--</span>
  &nbsp; Y: <span id="dbg-y" style="color:#f1c40f">--</span>
  &nbsp;<span id="dbg-hint" style="color:#7a8299;font-size:11px">· click để copy</span>
`;
document.body.appendChild(coordHUD);

document.addEventListener('mousemove', function(e) {
    const rect = document.getElementById('map-container').getBoundingClientRect();
    const inside = e.clientX >= rect.left && e.clientX <= rect.right
        && e.clientY >= rect.top  && e.clientY <= rect.bottom;

    if (!inside) {
        coordHUD.style.display = 'none';
        return;
    }

    const x = ((e.clientX - rect.left) / rect.width  * 100).toFixed(1);
    const y = ((e.clientY - rect.top)  / rect.height * 100).toFixed(1);

    document.getElementById('dbg-x').textContent = x + '%';
    document.getElementById('dbg-y').textContent = y + '%';
    coordHUD.style.display = 'flex';
});

document.addEventListener('click', function(e) {
    if (placingMarker) return;
    const rect = document.getElementById('map-container').getBoundingClientRect();
    const inside = e.clientX >= rect.left && e.clientX <= rect.right
        && e.clientY >= rect.top  && e.clientY <= rect.bottom;
    if (!inside) return;

    const x = ((e.clientX - rect.left) / rect.width  * 100).toFixed(1);
    const y = ((e.clientY - rect.top)  / rect.height * 100).toFixed(1);

    navigator.clipboard.writeText(`x: ${x}, y: ${y}`);
    showNotif(`📍 Đã copy → x: ${x}, y: ${y}`, 'success');
    console.log(`%c📍 x: ${x}, y: ${y}`, 'color:#f1c40f;font-weight:bold');
});


 */
// ZOOM

(function initZoomPan() {
    const container = document.getElementById('map-container');
    const mapArea   = document.getElementById('mapArea');

    // Giới hạn zoom
    const ZOOM_MIN  = 0.5;
    const ZOOM_MAX  = 15;
    const ZOOM_STEP = 0.10;

    let scale  = 1;
    let originX = 0;
    let originY = 0;

    // Áp dụng transform
    function applyTransform() {
        container.style.transform =
            `translate(${originX}px, ${originY}px) scale(${scale})`;

        // Cập nhật label %
        document.getElementById('zoomLevel').textContent =
            Math.round(scale * 100) + '%';

        // Marker giữ kích thước cố định — bù lại scale
        document.querySelectorAll('.marker').forEach(m => {
            m.style.transform =
                `translate(-50%, -100%) scale(${1 / scale})`;
        });
    }

    // Giới hạn pan không ra ngoài quá xa
    function clampPan() {
        const maxPan = 300 * scale;
        originX = Math.max(-maxPan, Math.min(maxPan, originX));
        originY = Math.max(-maxPan, Math.min(maxPan, originY));
    }

    // Zoom vào điểm con trỏ chuột
    function zoomAt(clientX, clientY, delta) {
        const rect     = container.getBoundingClientRect();
        const newScale = Math.min(ZOOM_MAX,
            Math.max(ZOOM_MIN, scale + delta));
        if (newScale === scale) return;

        // Tính offset để zoom vào đúng điểm con trỏ
        const ratio  = newScale / scale;
        const cx     = clientX - (rect.left + rect.width  / 2);
        const cy     = clientY - (rect.top  + rect.height / 2);

        originX = cx - ratio * (cx - originX);
        originY = cy - ratio * (cy - originY);
        scale   = newScale;

        clampPan();
        applyTransform();
    }

    mapArea.addEventListener('wheel', function(e) {
        e.preventDefault();
        const delta = e.deltaY < 0 ? ZOOM_STEP : -ZOOM_STEP;
        zoomAt(e.clientX, e.clientY, delta);
    }, { passive: false });

    document.getElementById('btnZoomIn').addEventListener('click', () => {
        const rect = mapArea.getBoundingClientRect();
        zoomAt(rect.left + rect.width / 2,
            rect.top  + rect.height / 2, ZOOM_STEP * 2);
    });

    document.getElementById('btnZoomOut').addEventListener('click', () => {
        const rect = mapArea.getBoundingClientRect();
        zoomAt(rect.left + rect.width / 2,
            rect.top  + rect.height / 2, -ZOOM_STEP * 2);
    });

    document.getElementById('btnZoomReset').addEventListener('click', () => {
        scale   = 1;
        originX = 0;
        originY = 0;
        applyTransform();
    });

    let isDragging = false;
    let dragStartX = 0;
    let dragStartY = 0;
    let panStartX  = 0;
    let panStartY  = 0;

    mapArea.addEventListener('mousedown', function(e) {
        if (e.target.closest('.marker')) return;
        if (e.button !== 0) return;

        isDragging = true;
        dragStartX = e.clientX;
        dragStartY = e.clientY;
        panStartX  = originX;
        panStartY  = originY;

        container.classList.add('dragging');
        e.preventDefault();
    });

    document.addEventListener('mousemove', function(e) {
        if (!isDragging) return;
        originX = panStartX + (e.clientX - dragStartX);
        originY = panStartY + (e.clientY - dragStartY);
        clampPan();
        applyTransform();
    });

    document.addEventListener('mouseup', function() {
        if (!isDragging) return;
        isDragging = false;
        container.classList.remove('dragging');
    });

    let lastTouchDist = 0;
    let lastTouchX    = 0;
    let lastTouchY    = 0;

    mapArea.addEventListener('touchstart', function(e) {
        if (e.touches.length === 2) {
            // Pinch to zoom
            const dx = e.touches[0].clientX - e.touches[1].clientX;
            const dy = e.touches[0].clientY - e.touches[1].clientY;
            lastTouchDist = Math.hypot(dx, dy);
        } else if (e.touches.length === 1) {
            // Pan
            lastTouchX = e.touches[0].clientX;
            lastTouchY = e.touches[0].clientY;
            panStartX  = originX;
            panStartY  = originY;
        }
    }, { passive: true });

    mapArea.addEventListener('touchmove', function(e) {
        if (e.touches.length === 2) {
            e.preventDefault();
            const dx   = e.touches[0].clientX - e.touches[1].clientX;
            const dy   = e.touches[0].clientY - e.touches[1].clientY;
            const dist = Math.hypot(dx, dy);
            const midX = (e.touches[0].clientX + e.touches[1].clientX) / 2;
            const midY = (e.touches[0].clientY + e.touches[1].clientY) / 2;
            const delta = (dist - lastTouchDist) * 0.01;
            zoomAt(midX, midY, delta);
            lastTouchDist = dist;
        } else if (e.touches.length === 1) {
            originX = panStartX + (e.touches[0].clientX - lastTouchX);
            originY = panStartY + (e.touches[0].clientY - lastTouchY);
            clampPan();
            applyTransform();
        }
    }, { passive: false });

    document.addEventListener('keydown', function(e) {
        if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;

        const rect = mapArea.getBoundingClientRect();
        const cx   = rect.left + rect.width  / 2;
        const cy   = rect.top  + rect.height / 2;

        switch(e.key) {
            case '+': case '=': zoomAt(cx, cy,  ZOOM_STEP * 2); break;
            case '-': case '_': zoomAt(cx, cy, -ZOOM_STEP * 2); break;
            case '0':           // Reset
                scale = 1; originX = 0; originY = 0;
                applyTransform(); break;
            case 'ArrowUp':    originY += 30; clampPan(); applyTransform(); break;
            case 'ArrowDown':  originY -= 30; clampPan(); applyTransform(); break;
            case 'ArrowLeft':  originX += 30; clampPan(); applyTransform(); break;
            case 'ArrowRight': originX -= 30; clampPan(); applyTransform(); break;
        }
    });

    window.mapZoom = {
        zoomAt,
        applyTransform,
        getState: () => ({ scale, originX, originY }),
        setState: (ox, oy) => { originX = ox; originY = oy; }
    };

    applyTransform();
})();

// PROJECT LIST
function toggleProjectList() {
    const panel = document.getElementById('projectListPanel');
    panel.classList.toggle('open');
    if (panel.classList.contains('open')) renderProjectList();
}

function renderProjectList() {
    const body = document.getElementById('projectListBody');
    const typeIcon = { tunnel:'', highway:'', railway:'', airport:'', bridge:'', road:'' };

    body.innerHTML = DB.projects.map(proj => `
        <div class="project-list-item" onclick="onListItemClick('${proj.id}')">
            <div class="project-list-dot ${proj.status}"></div>
            <span class="project-list-name">${proj.name}</span>
            <span class="project-list-type">${typeIcon[proj.type] || ''}</span>
        </div>
    `).join('');
}

function onListItemClick(id) {
    const proj = DB.projects.find(p => p.id === id);
    if (!proj) return;

    // Hiện detail panel
    showDetail(proj);

    // Đóng list panel
    document.getElementById('projectListPanel').classList.remove('open');

    // Bỏ selected cũ
    document.querySelectorAll('.marker').forEach(m => m.classList.remove('selected'));

    // Phóng to marker được chọn
    const marker = document.querySelector(`.marker[data-id="${id}"]`);
    if (marker) marker.classList.add('selected');

    // Zoom vào vị trí marker trên bản đồ
    zoomToMarker(proj);
}

function zoomToMarker(proj) {
    const container = document.getElementById('map-container');
    const mapArea   = document.getElementById('mapArea');

    const mapRect  = mapArea.getBoundingClientRect();
    const contRect = container.getBoundingClientRect();

    // Tính tọa độ pixel của marker trong map-container gốc (480x480)
    const markerXpx = (proj.x / 100) * 480;
    const markerYpx = (proj.y / 100) * 480;

    // Tâm của mapArea
    const centerX = mapRect.left + mapRect.width  / 2;
    const centerY = mapRect.top  + mapRect.height / 2;

    // Zoom target
    const TARGET_SCALE = 25;

    // Tọa độ pixel của marker trong viewport hiện tại
    const markerClientX = contRect.left + markerXpx * (contRect.width  / 480);
    const markerClientY = contRect.top  + markerYpx * (contRect.height / 480);

    // Zoom vào marker
    window.mapZoom.zoomAt(markerClientX, markerClientY, TARGET_SCALE - window.mapZoom.getState().scale);

    // Sau khi zoom, pan để marker ra giữa màn hình (trừ đi độ rộng panel)
    setTimeout(() => {
        const panelWidth = document.getElementById('detailPanel').classList.contains('open') ? 420 : 0;
        const state = window.mapZoom.getState();
        const newContRect = container.getBoundingClientRect();

        const newMarkerX = newContRect.left + markerXpx * (newContRect.width  / 480);
        const newMarkerY = newContRect.top  + markerYpx * (newContRect.height / 480);

        const targetCX = mapRect.left + (mapRect.width - panelWidth) / 2;
        const targetCY = mapRect.top  + mapRect.height / 2;

        window.mapZoom.setState(
            state.originX + (targetCX - newMarkerX),
            state.originY + (targetCY - newMarkerY)
        );
        window.mapZoom.applyTransform();
    }, 50);
}

renderMarkers();

// BACKGROUND SLIDESHOW
const BG_IMAGES = [
    'images/backgrounds/bg1.jpeg',
    'images/backgrounds/bg2.jpeg',
    'images/backgrounds/bg3.jpg',
    'images/backgrounds/bg4.jpg',
    'images/backgrounds/bg5.jpg',
    'images/backgrounds/bg6.jpg',
    'images/backgrounds/bg7.jpg',
    'images/backgrounds/bg8.jpg',

];

const BG_INTERVAL = 5000; // Mặc định 5s

(function initSlideshow() {
    const container = document.getElementById('bgSlideshow');

    // Tạo các slide
    BG_IMAGES.forEach((src, i) => {
        const div = document.createElement('div');
        div.className = 'bg-slide' + (i === 0 ? ' active' : '');
        div.style.backgroundImage = `url('${src}')`;
        container.appendChild(div);
    });

    const slides = container.querySelectorAll('.bg-slide');
    let current = 0;

    setInterval(() => {
        slides[current].classList.remove('active');
        current = (current + 1) % slides.length;
        slides[current].classList.add('active');
    }, BG_INTERVAL);
})();

// COMPANY TICKER
const COMPANIES = [
    {
        name: 'Tập đoàn Đèo Cả',
        short: 'ĐC',
        tag: 'PPP',
        logo: ''
    },
];

(function initTicker() {
    const track = document.getElementById('tickerTrack');
    if (!track) return;

    // Render 1 lần
    function renderItems() {
        return COMPANIES.map(c => `
      <div class="ticker-item">
        ${c.logo
            ? `<img class="ticker-logo" src="${c.logo}" alt="${c.short}">`
            : `<div class="ticker-logo-text">${c.short}</div>`
        }
        <span class="ticker-name">${c.name}</span>
        ${c.tag ? `<span class="ticker-tag">${c.tag}</span>` : ''}
      </div>
    `).join('');
    }

    // Nhân đôi để tạo hiệu ứng cuộn vô tận
    track.innerHTML = renderItems() + renderItems();
})();
