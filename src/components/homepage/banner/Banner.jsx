import '../../../styles/Banner.css';
import bgShadow from '../../../assets/bg-shadow.png';
import bannerImg from '../../../assets/banner-main.png'

const Banner = () => {
    return (
        <div className="bg-[#131313] rounded-3xl relative mb-22">
            <img className="w-full" src={bgShadow} width="100%" height="100%" style={{ objectFit: 'fill' }} alt="Background Shadow"></img>
            <div className='absolute inset-0 py-16 px-2.5 flex flex-col items-center justify-center text-center'>
                <img className="mb-6" src={bannerImg}></img>
                <h2 className="text-white font-bold text-[40px] mb-4">Assemble Your Ultimate Dream 11 Cricket Team</h2>
                <h4 className="text-2xl text-white/70 font-medium mb-6">Beyond Boundaries Beyond Limits</h4>
                <button class="btn bg-[#E7FE29] rounded-2xl border-none outline-1 outline-[#E7FE29] outline-offset-6">Claim Free Credit</button>
            </div>
        </div>
    );
};

export default Banner;