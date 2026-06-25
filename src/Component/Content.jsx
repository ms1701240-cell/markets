

const Content = () => {
  return (
    // ضفنا overflow-hidden عشان حركة الـ fade-right متعملش سكرول بالعرض
    <div className="content bg-danger bk py-5 overflow-hidden">
        <div className='container'>
            <div className='row justify-content-center'>
                {/* جربت أغير النوع لـ fade-up لأنه أضمن في التجربة */}
                <div className="col-10 col-md-4 mb-4" data-aos="fade-up">
                    <div className="card w-100 bg-dark text-white text-center mt-3 p-3" style={{borderRadius:'20px', border:'none'}}>
                      <div className="card-body">
                        <i className="fa-solid fa-truck-fast text-danger fs-1 mb-3"></i>
                        <h5 className="card-title fw-bold">شحن يغطي كل مكان</h5>
                        <p className="card-text small">تصل إليك أينما كنت، شحن سريع ومؤمن لجميع المحافظات.</p>
                      </div>
                    </div>
                </div>

                <div className="col-10 col-md-4 mb-4" data-aos="fade-up" data-aos-delay="200">
                    <div className="card w-100 bg-dark text-white text-center mt-3 p-3" style={{borderRadius:'20px', border:'none'}}>
                      <div className="card-body">
                        <i className="fa-solid fa-shield-halved text-danger fs-1 mb-3"></i>
                        <h5 className="card-title fw-bold">تسوق بكل أمان</h5>
                        <p className="card-text small">استمتع بتجربة تسوق آمنة مع خيارات الدفع عند الاستلام.</p>
                      </div>
                    </div>
                </div>

                <div className="col-10 col-md-4 mb-4" data-aos="fade-up" data-aos-delay="400">
                    <div className="card w-100 bg-dark text-white text-center mt-3 p-3" style={{borderRadius:'20px', border:'none'}}>
                      <div className="card-body ">
                        <i className="fa-solid fa-gem text-danger fs-1 mb-3"></i>
                        <h5 className="card-title fw-bold">خامات VEXEL الأصلية</h5>
                        <p className="card-text small">قطع مختارة بعناية فائقة لتناسب أسلوب حياتك العصري.</p>
                      </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
  )
}

export default Content