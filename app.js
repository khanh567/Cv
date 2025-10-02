const express = require('express');
const app = express();
const port = 3000;

// Cấu hình EJS làm template engine
app.set('view engine', 'ejs');

// Cung cấp file tĩnh (CSS)
app.use(express.static('public'));

// Dữ liệu CV
const cvData = {
  name: 'Đào Hữu Khánh',
  title: 'Thực tập sinh Công nghệ Thông tin',
  contact: {
    phone: '+84 896127521',
    email: '22t1020172@husc.edu.vn',
    address: 'Mỹ Thượng, TP. Huế',
    linkedin: 'linkedin.com/in/huukhanh',
    github: 'github.com/khanh567'
  },
  profile: 'Sinh viên năm cuối chuyên ngành Công nghệ Thông tin tại Đại học Khoa học Huế, mong muốn tham gia chương trình thực tập tại công ty để áp dụng kiến thức về lập trình web và dữ liệu vào thực tế. Tôi đam mê phát triển phần mềm và mong muốn học hỏi từ môi trường chuyên nghiệp để phát triển kỹ năng, góp phần vào các dự án công nghệ sáng tạo.',
  education: [
    {
      institution: 'Đại học Khoa học Huế - Công nghệ Thông tin',
      duration: '2022 - Hiện tại',
      gpa: '2.65/4.0'
    },
    {
      institution: 'Trường THPT Phan Đăng Lưu',
      duration: '2018 - 2021',
      gpa: '9.0/10'
    }
  ],
  skills: [
    'Python',
    'HTML/CSS/JavaScript',
    'React.js',
    'SQL',
    'Git',
    'Docker',
    'Project Management',
    'Teamwork',
    'Problem-solving'
  ],
  languages: [
    'Tiếng Anh (Cơ bản)',
    'Tiếng Hàn (Cơ bản)'
  ],
  hobbies: [
    'Đá bóng',
    'Bơi lội',
    'Cầu lông'
  ],
  experience: [
    {
      role: 'Thực tập sinh Phát triển Web - Công ty HK',
      duration: '06/2024 - 08/2024',
      tasks: [
        'Phát triển giao diện website sử dụng HTML/CSS/JavaScript.',
        'Hỗ trợ tối ưu hóa cơ sở dữ liệu SQL.',
        'Tham gia nhóm phát triển dự án e-commerce, giảm thời gian tải trang 20%.'
      ]
    },
    {
      role: 'Dự án nhóm tại trường: Website đặt món cho nhà hàng',
      duration: '01/2024 - 05/2024',
      tasks: [
        'Vai trò: Lập trình viên backend.',
        'Sử dụng Python và Flask để xây dựng API.'
      ]
    }
  ],
  projects: [
    {
      name: 'Website Portfolio Cá Nhân',
      description: 'Xây dựng website cá nhân để trưng bày CV và dự án sử dụng React.js và Firebase.',
      technologies: 'HTML, CSS, JavaScript, React',
      result: 'Hoàn thành và deploy trên GitHub Pages.',
      link: 'github.com/nguyenvana/portfolio'
    },
    {
      name: 'Phân tích dữ liệu COVID-19',
      description: 'Sử dụng Python để phân tích dữ liệu từ nguồn công khai và vẽ biểu đồ.',
      technologies: 'Python, Pandas, Matplotlib',
      result: 'Báo cáo chi tiết với insights về xu hướng dịch bệnh.'
    }
  ],
  activities: [
    'Thành viên Câu lạc bộ Kỹ năng Lửa Xanh'
  ],
  certificates: [
    'Google IT Support Professional Certificate (Coursera, 06/2024)',
    'AWS Certified Cloud Practitioner (Amazon Web Services, 03/2023)',
    'Python for Everybody (University of Michigan, Coursera, 08/2022)'
  ]
};

// Route chính để render CV
app.get('/', (req, res) => {
  res.render('index', { cv: cvData });
});

// Khởi động server
app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
