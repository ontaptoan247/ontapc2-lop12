const questionsData = [
    {
        "id": "p1_1",
        "type": "mcq",
        "part": 1,
        "text": "Cho đoạn thẳng AB và I là trung điểm của AB. Khẳng định nào đúng?",
        "options": [
            "A. $\\overrightarrow{IA}=\\overrightarrow{IB}$",
            "B. $\\overrightarrow{AI}=\\overrightarrow{BI}$",
            "C. $\\overrightarrow{IA}=-\\overrightarrow{IB}$",
            "D. $\\overrightarrow{AI}=-2\\overrightarrow{IB}$"
        ],
        "answer": 2
    },
    {
        "id": "p1_2",
        "type": "mcq",
        "part": 1,
        "text": "Cho hình hộp $ABCD.A'B'C'D'$. Vecto $\\overrightarrow{AB}+\\overrightarrow{AD}+\\overrightarrow{AA'}$ bằng",
        "options": [
            "A. $\\overrightarrow{AC}$",
            "B. $\\overrightarrow{BD'}$",
            "C. $\\overrightarrow{A'C}$",
            "D. $\\overrightarrow{AC'}$"
        ],
        "answer": 3
    },
    {
        "id": "p1_3",
        "type": "mcq",
        "part": 1,
        "text": "Trong không gian Oxyz, cho $A(-1;2;3)$ và $B(2;-2;5)$. Tọa độ $\\overrightarrow{AB}$ là",
        "options": [
            "A. $(-3;4;-2)$",
            "B. $(3;-4;2)$",
            "C. $(1;0;8)$",
            "D. $(3;0;2)$"
        ],
        "answer": 1
    },
    {
        "id": "p1_4",
        "type": "mcq",
        "part": 1,
        "text": "Trong không gian Oxyz, độ dài của vectơ $\\overrightarrow{a}=(2;-1;2)$ bằng",
        "options": [
            "A. $\\sqrt{5}$",
            "B. $\\sqrt{7}$",
            "C. $3$",
            "D. $5$"
        ],
        "answer": 2
    },
    {
        "id": "p1_5",
        "type": "mcq",
        "part": 1,
        "text": "Cho $\\overrightarrow{a}=(1;2;-1)$. Vectơ nào sau đây vuông góc với $\\overrightarrow{a}$?",
        "options": [
            "A. $(1;0;1)$",
            "B. $(1;1;1)$",
            "C. $(2;-1;-1)$",
            "D. $(0;1;1)$"
        ],
        "answer": 0
    },
    {
        "id": "p1_6",
        "type": "mcq",
        "part": 1,
        "text": "Góc giữa hai vectơ $\\overrightarrow{u}=(1;1;0)$ và $\\overrightarrow{v}=(1;0;1)$ bằng",
        "options": [
            "A. $30^{\\circ}$",
            "B. $60^{\\circ}$",
            "C. $90^{\\circ}$",
            "D. $120^{\\circ}$"
        ],
        "answer": 1
    },
    {
        "id": "p1_7",
        "type": "mcq",
        "part": 1,
        "text": "Một kho hàng dạng hình hộp chữ nhật dài 8 m, rộng 6 m, cao 4 m. Chọn gốc tọa độ tại một góc sàn, các trục Ox, Oy theo hai cạnh sàn và Oz thẳng đứng. Cảm biến đặt chính giữa trần có tọa độ",
        "img": "images/p1_7.jpg",
        "options": [
            "A. $(8;6;4)$",
            "B. $(4;3;2)$",
            "C. $(8;3;4)$",
            "D. $(4;3;4)$"
        ],
        "answer": 3
    },
    {
        "id": "p1_8",
        "type": "mcq",
        "part": 1,
        "text": "Trong Oxyz, trọng tâm tam giác ABC với $A(3;0;0)$, $B(0;6;0)$, $C(0;0;9)$ là",
        "options": [
            "A. $(1;2;3)$",
            "B. $(3;2;1)$",
            "C. $(1;3;2)$",
            "D. $(3;6;9)$"
        ],
        "answer": 0
    },
    {
        "id": "p1_9",
        "type": "mcq",
        "part": 1,
        "text": "Cho $\\overrightarrow{a}=(1;0;1)$, $\\overrightarrow{b}=(0;2;-1)$ và $\\overrightarrow{c}=(3;4;1)$. Nếu $\\overrightarrow{c}=x\\overrightarrow{a}+y\\overrightarrow{b}$ thì $x+y$ bằng",
        "options": [
            "A. $3$",
            "B. $4$",
            "C. $5$",
            "D. $6$"
        ],
        "answer": 2
    },
    {
        "id": "p1_10",
        "type": "mcq",
        "part": 1,
        "text": "Trong không gian Oxyz, cho $\\overrightarrow{a}=(1;2;0)$ và $\\overrightarrow{b}=(0;1;3)$. Tích vô hướng $\\overrightarrow{a}\\cdot\\overrightarrow{b}$ bằng",
        "options": [
            "A. $0$",
            "B. $2$",
            "C. $3$",
            "D. $8$"
        ],
        "answer": 1
    },
    {
        "id": "p1_11",
        "type": "mcq",
        "part": 1,
        "text": "Một thiết bị bay chuyển từ $A(1;2;3)$ đến $B(4;6;3)$ (đơn vị: km). Quãng đường thẳng AB bằng",
        "options": [
            "A. 3 km",
            "B. 4 km",
            "C. $\\sqrt{13}$ km",
            "D. 5 km"
        ],
        "answer": 3
    },
    {
        "id": "p1_12",
        "type": "mcq",
        "part": 1,
        "text": "Một camera ở vị trí $A(2;-3;4)$. Hình chiếu vuông góc của A lên mặt phẳng (Oxz) là",
        "options": [
            "A. $(2;0;4)$",
            "B. $(0;-3;4)$",
            "C. $(2;-3;0)$",
            "D. $(2;3;4)$"
        ],
        "answer": 0
    },
    {
        "id": "p2_1",
        "type": "tf",
        "part": 2,
        "text": "Một phòng thí nghiệm dạng hình hộp chữ nhật dài 12 m, rộng 8 m, cao 4 m. Chọn hệ trục như hình vẽ sau. Hai đầu đặt hai công tắc tại $A(0;0;1)$, $B(12;8;1)$ và đèn trần đặt tại $P(6;4;4)$.",
        "img": "images/p2_1.jpg",
        "stmts": [
            "a) Trung điểm của AB là $H(6;4;1)$.",
            "b) $\\overrightarrow{AP}=(6;4;4)$.",
            "c) $AP=\\sqrt{61}$ m.",
            "d) $\\cos(\\overrightarrow{AP},\\overrightarrow{BP})=-\\frac{43}{61}$."
        ],
        "answer": [true, false, true, true]
    },
    {
        "id": "p2_2",
        "type": "tf",
        "part": 2,
        "text": "Một kiện hàng dạng hình hộp chữ nhật $ABCD.A'B'C'D'$ có $AB=3$ dm, $AD=4$ dm, $AA'=12$ dm; ba cạnh AB, AD, $AA'$ đôi một vuông góc.",
        "stmts": [
            "a) $\\overrightarrow{AC'}=\\overrightarrow{AB}+\\overrightarrow{AD}+\\overrightarrow{AA'}$.",
            "b) $AC'=13$ dm.",
            "c) $\\cos(\\overrightarrow{AC'},\\overrightarrow{AA'})=\\frac{12}{13}$.",
            "d) Nếu N là trung điểm của $A'C'$ thì $\\overrightarrow{AN}=\\frac{1}{2}(\\overrightarrow{AB}+\\overrightarrow{AD}+\\overrightarrow{AA'})$."
        ],
        "answer": [true, true, true, false]
    },
    {
        "id": "p2_3",
        "type": "tf",
        "part": 2,
        "text": "Một robot dưới nước chịu ba lực (đơn vị: N) $\\overrightarrow{F}_1=(6;0;0)$, $\\overrightarrow{F}_2=(0;8;0)$, $\\overrightarrow{F}_3=(-2;-2;4)$. Gọi $\\overrightarrow{R}=\\overrightarrow{F}_1+\\overrightarrow{F}_2+\\overrightarrow{F}_3$ là hợp lực.",
        "stmts": [
            "a) $\\overrightarrow{F}_1\\perp\\overrightarrow{F}_2$.",
            "b) $|\\overrightarrow{F}_1+\\overrightarrow{F}_2|=10$ N.",
            "c) $\\overrightarrow{R}=(4;6;4)$.",
            "d) Góc giữa $\\overrightarrow{R}$ và hướng thẳng đứng $\\overrightarrow{k}=(0;0;1)$ có côsin lớn hơn $\\frac{1}{2}$."
        ],
        "answer": [true, true, true, false]
    },
    {
        "id": "p2_4",
        "type": "tf",
        "part": 2,
        "text": "Trong không gian Oxyz, cho $A(2;0;0)$, $B(0;2;0)$, $C(0;0;2)$. Điểm I thỏa mãn $2\\overrightarrow{IA}+\\overrightarrow{IB}+\\overrightarrow{IC}=\\overrightarrow{0}$.",
        "stmts": [
            "a) Điểm I tồn tại duy nhất.",
            "b) $I(1;\\frac{1}{2};\\frac{1}{2})$.",
            "c) $IA=\\frac{\\sqrt{6}}{2}$.",
            "d) Với $M\\in(Oxy)$, giá trị nhỏ nhất của $T=2MA^2+MB^2+MC^2$ bằng 10."
        ],
        "answer": [true, true, true, false]
    },
    {
        "id": "p3_1",
        "type": "sa",
        "part": 3,
        "text": "Một phòng học dài 9,6 m, rộng 7,2 m, cao 3,6 m. Gốc tọa độ đặt tại một góc sàn; Ox, Oy theo hai cạnh sàn, Oz thẳng đứng. Móc treo quạt ở chính giữa trần và thanh treo động cơ dài 0,6 m theo phương thẳng đứng. Nếu động cơ có tọa độ $I(a;b;c)$, hãy tính $a+b+c$.",
        "answer": 11.4
    },
    {
        "id": "p3_2",
        "type": "sa",
        "part": 3,
        "text": "Một máy bay bay theo đường thẳng từ $A(-20;15;6)$ đến điểm hạ cánh $B(10;-9;0)$ (đơn vị: km). Tính góc giữa đường bay và mặt đất (Oxy), làm tròn đến hàng phần trăm của độ.",
        "answer": 8.88
    },
    {
        "id": "p3_3",
        "type": "sa",
        "part": 3,
        "text": "Một thiết bị có trọng lượng $24\\sqrt{3}$ N được giữ cân bằng bởi ba sợi cáp giống nhau. Ba lực căng $\\overrightarrow{T}_1$, $\\overrightarrow{T}_2$, $\\overrightarrow{T}_3$ có cùng độ lớn, đôi một vuông góc và hợp lực của chúng cân bằng trọng lực. Tính độ lớn lực căng của mỗi cáp.",
        "answer": 24
    },
    {
        "id": "p3_4",
        "type": "sa",
        "part": 3,
        "text": "Trong không gian Oxyz, hai khinh khí cầu ở các vị trí $A(4;-3;1,2)$ và $B(-2;5;0,8)$ (đơn vị: km). Một trạm quan sát M được đặt trên mặt đất (Oxy). Tìm giá trị nhỏ nhất của $MA+MB$, làm tròn đến hàng phần mười của kilômét.",
        "answer": 10.2
    },
    {
        "id": "p3_5",
        "type": "sa",
        "part": 3,
        "text": "Một thiết bị bay chuyển động thẳng đều từ $A(0;0;4)$ đến $B(6;3;1)$ (đơn vị: km). Trạm điều khiển đặt tại $C(2;4;3)$ và chỉ nhận được tín hiệu khi thiết bị cách trạm không quá 3 km. Tính độ dài phần quãng đường AB mà trạm nhận được tín hiệu, làm tròn đến hàng phần mười của kilômét.",
        "answer": 2.4
    },
    {
        "id": "p3_6",
        "type": "sa",
        "part": 3,
        "text": "Ba trạm phát đặt tại $A(4;0;3)$, $B(0;6;3)$, $C(2;2;9)$. Một bộ thu $M(x;y;0)$ phải nằm trên tuyến đường thẳng $x+y=6$. Chỉ số suy hao được mô hình hóa bởi $E=MA^2+MB^2+2MC^2$. Tìm giá trị nhỏ nhất của E (làm tròn đến hàng đơn vị).",
        "answer": 212
    }
];