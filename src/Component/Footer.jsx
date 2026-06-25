

const Footer = () => {
  return (
    <div className="foot">
      <div className="container ">
        <div className="row d-flex justify-content-around">
           <div className="col col-md-4 mt-5">
            <h2 className="text-dark fw-bold mb-3 fs-4 text-center text-white">VEXEL</h2>
            <p className="text-white small fs-5" style={{lineHeight:'1.8'}}>
              نحن نوفر لك أحدث المنتجات الأصلية بضمان حقيقي وتجربة تسوق فريدة. انضم لعائلة فيكسيل اليوم.
            </p>
            <div className="d-flex justify-content-center justify-content-md-start gap-3 mt-3">
              <a href="https://www.facebook.com/yourpage" target="_blank" className="text-white fs-5"><i className="fa-brands fa-facebook"></i></a>
              <a href="https://www.instagram.com/yourprofile" target="_blank" className="text-white fs-5"><i className="fa-brands fa-instagram"></i></a>
              <a href="https://wa.me/201203579604" target="_blank" className="text-white fs-5"><i className="fa-brands fa-whatsapp"></i></a>
            </div>
          </div>
            <div className="col col-md-4 mt-5">
              <h5 className="fw-bold text-center text-white"> Contact Us </h5>
              <div className="fs-5 small text-center text-white">
                <p>الاسكندريه , جمهوريه مصر العربيه <i className="fa-solid fa-location-dot text-white me-2"></i></p>
                <p> +20 12 03579604 <i className="fa-solid fa-phone text-white me-2"></i></p>
                <p ><i className="fa-solid fa-envelope text-white me-2"></i> support@vexel.com</p>
              </div>
            </div>
           
        </div>
      </div>
    </div>
  )
}

export default Footer