import axios from "axios";
import { useEffect, useState } from "react";


const Feedback = () => {
  const[form,setform]=useState({
    nameuser:'',
    rate:5,
    commet:'',
    
  });
  const[allcomments,setcomments]=useState([])
  const getterest=()=>{
    try{
      axios.get('http://localhost:5000/getfeedbacks').then(res=>{
        setcomments(res.data)
      })
    }
    catch(err){
      console.log('error',err)
    }
  }
  useEffect(()=>{
    getterest()
  },[])
  const submitform= async(e)=>{
    e.preventDefault();
    try{
      const response= await axios.post('http://localhost:5000/apifeedback',form);
      alert('تم بنجاح');
      setform({
        nameuser: '',
      rate: 5,
      commet: ''
      })
       getterest();
    }
    catch (err) {
      alert("فشل الإرسال، تأكد أن السيرفر يعمل");
    }
  }
  return (
    <section className="feedback-section py-5 bgk">
      <div className="container ">
        <div className="row justify-content-center">
          <div className="col-md-6 border-0 shadow-lg rounded-5 p-0 overflow-hidden bg-dark">
            
            {/* Header بتاع الـ Form */}
            <div className="bg-danger p-4 text-center text-white">
              <i className="fa-solid fa-pen-to-square fs-1 mb-2"></i>
              <h3 className="fw-bold mb-0">رأيك يهمنا</h3>
              <p className="small mb-0 opacity-75">ساعدنا نطور VEXEL لخدمتك بشكل أفضل</p>
            </div>

            {/* محتوى الـ Form */}
            <form className="p-4 p-md-5 text-white" onSubmit={submitform} >
              <div className="mb-4">
                <label className="form-label small text-danger fw-bold">الاسم المستعار</label>
                <input 
                  type="text" 
                  className="form-control bg-dark text-white border-secondary p-3 shadow-none focus-danger" 
                  placeholder="مثال: أحمد محمد"
                  value={form.nameuser}
                  onChange={(e)=>setform({...form,nameuser:e.target.value})}
                />
              </div>

              <div className="mb-4">
                <label className="form-label small text-danger fw-bold">تقييمك للمتجر</label>
                <select className="form-select bg-dark text-white border-secondary p-3 shadow-none focus-danger" value={form.rate}  onChange={(e)=>setform({...form,rate:e.target.value})}>
                  <option value="5">⭐⭐⭐⭐⭐ ممتاز جداً</option>
                  <option value="4">⭐⭐⭐⭐ جيد جداً</option>
                  <option value="3">⭐⭐⭐ جيد</option>
                  <option value="2">⭐⭐ مقبول</option>
                  <option value="1">⭐ ضعيف</option>
                </select>
              </div>

              <div className="mb-4">
                <label className="form-label small text-danger fw-bold">اكتب تجربتك</label>
                <textarea 
                  className="form-control bg-dark text-white border-secondary p-3 shadow-none focus-danger" 
                  rows="4" 
                  placeholder="احكيلنا عن جودة المنتجات وسرعة التوصيل..."
                  value={form.commet}
                  onChange={(e)=>setform({...form,commet:e.target.value})}
                ></textarea>
              </div>

              <button type="submit" className="btn btn-danger w-100 py-3 fw-bold rounded-3 shadow">
                إرسال التقييم الآن
              </button>
            </form>

          </div>
        </div>
        <hr className="border-secondary my-5" />

        {/* كود عرض التعليقات (الـ GET) */}
        <div className="row mt-5">
          <h2 className="text-white text-center mb-5">آراء العملاء السابقين 🔥</h2>
          {allcomments.length > 0 ? (
            allcomments.map((item, index) => (
              <div className="col-md-4 mb-4" key={index}>
                <div>
                  {new Date(item.date).toLocaleDateString('ar-EG')}
                </div>
                <div className="card bg-dark text-white border-secondary h-100 shadow">
                  <div className="card-body">
                    <div className="d-flex justify-content-between align-items-start mb-3">
                      <h5 className="text-danger fw-bold mb-0">{item.nameuser}</h5>
                      <span className="badge bg-warning text-dark">{item.rate} ⭐</span>
                    </div>
                    <p className="card-text opacity-75 small">{item.commet}</p>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <p className="text-white text-center opacity-50">لا توجد تعليقات بعد.. كن أول من يعلق!</p>
          )}
          </div>
      </div>
    </section>
  );
};

export default Feedback;