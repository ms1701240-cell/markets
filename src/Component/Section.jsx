import { useEffect, useState } from "react";
import axios from "axios";
import AOS from 'aos';
import 'aos/dist/aos.css';
const Section = () => {
  
  const [prod, setprods] = useState([]); // تعريف حالة المنتجات

 
useEffect(() => {
    // 2. تشغيل المكتبة
    AOS.init({
      duration: 1000, // سرعة الحركة (ملي ثانية)
      once: false,     // الحركة تحصل مرة واحدة بس وأنت نازل
    });
  }, []);
  // 2. جلب المنتجات من الـ API
  useEffect(() => {
    axios
      .get("https://dummyjson.com/products/category/mens-shirts?limit=10")
      .then((res) => {
        setprods(res.data.products);
      })
      .catch((err) => console.log(err));
  }, []);

  return (
    <div className="bgk">
      {/* عرض الجزيئات فقط عندما يتم تهيئتها */}
    
      {/* محتوى السلايدر */}
      <div className="size py-5" >
        <div className="text-center mb-2">
          <span className="badge rounded-pill text-bg-danger text-black fs-3">احدث الملابس</span>
        </div>

        <div className="container">
          <div id="vexelCarousel" className="carousel slide shadow-lg " data-bs-ride="carousel">
            
            {/* Indicators */}
            <div className="carousel-indicators">
              {prod.map((_, index) => (
                <button
                  key={index}
                  type="button"
                  data-bs-target="#vexelCarousel"
                  data-bs-slide-to={index}
                  className={index === 0 ? "active" : ""}
                  aria-current={index === 0 ? "true" : "false"}
                ></button>
              ))}
            </div>

            {/* Carousel Content */}
            <div className="carousel-inner rounded-5">
              {prod.map((banner, index) => (
                <div className={`carousel-item ${index === 0 ? "active" : ""}`} key={banner.id} data-bs-interval="3000">
                  <img
                    src={banner.thumbnail}
                    className="d-block w-100 bg-danger"
                    style={{ objectFit: "contain", height: "400px" }}
                    alt="..."
                  />
                  <div className="carousel-caption" style={{ background: "rgba(0,0,0,0.6)", borderRadius: "10px" }}>
                    <h5>{banner.title}</h5>
                    <p className="text-danger fw-bold fs-4">${banner.price}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* أزرار التحكم - مهمة جداً عشان التقليب بالضغط */}
            <button className="carousel-control-prev" type="button" data-bs-target="#vexelCarousel" data-bs-slide="prev">
              <span className="carousel-control-prev-icon"></span>
            </button>
            <button className="carousel-control-next" type="button" data-bs-target="#vexelCarousel" data-bs-slide="next">
              <span className="carousel-control-next-icon"></span>
            </button>
          </div>
        </div>
      </div>
      
      <div class="row gy-4 justify-content-around ">
  <div class="col-12  col-md-5 " data-aos="fade-right">
    <div class="card bg-dark rounded-4 h-100">
      <div class="card-body text-danger">
        <i className="fas fa-tshirt fa-3x text-danger mb-3"></i>
        <h5 class="card-title ">اعلي جوده خامات</h5>
        <p class="card-text">نستخدم قطن طبيعي 100% يضمن لك الراحة والمتانة مع كثرة الاستخدام والغسيل</p>
      
      </div>
    </div>
  </div>
  <div class="col-12 col-md-5 " data-aos="fade-right">
    <div class="card bg-dark h-100 rounded-4">
      <div class="card-body text-danger">
        <i className="fas fa-tags fa-3x text-danger mb-3"></i>
        <h5 class="card-title">افضل الاسعار</h5>
        <p class="card-text">نقدم لك معادلة السعر مقابل القيمة؛ ملابس براند عالمي بأسعار تناسب ميزانيتك.</p>
      
      </div>
    </div>
  </div>
</div>
    </div>
  );
};

export default Section;