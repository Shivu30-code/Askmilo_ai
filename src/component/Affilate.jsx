import React from 'react'
import { useNavigate } from "react-router-dom";
import home from '../assets/home.png'
import affiliate from '../assets/affiliate.png'

const Affilate = () => {
  const navigate = useNavigate();

  return (
    <div className='max-w-6xl mx-auto mt-20 px-4'>
      
        <div className="flex flex-col md:flex-row items-center justify-between gap-10">

            <div className="w-full md:w-1/2">
                <h2 className="text-5xl font-bold mb-4">
                    Join The Ask Milo Affiliate Program
                </h2>

                <p className="text-gray-300 text-2xl">
                    If you love Ask Milo as much as we do, why don’t you become an affiliate and market the platform to your connections. We have a very attractive commission scheme for any subscriptions secured through you.
                </p>

                <button
                    className="text-white rounded-xl px-8 py-3 mt-6 cursor-pointer btn"
                    onClick={() => navigate('/signup')}
                >
                    Affiliate Signup
                </button>
            </div>

            <div className="w-full md:w-1/2 flex justify-center">
            <img
                src={home}
                alt="home"
                className="w-full max-w-[280] md:max-w-[450px] h-auto object-contain"
            />
            </div>
        </div>

        <div className='mt-30'>
            <h1 className='text-3xl font-bold text-center'>Get Started Today</h1>
            <p className='text-2xl text-center text-gray-200 mt-5'>Join our affiliate network and start earning commissions for every successful referral. T&Cs apply.</p>
            <div className='mt-10'>
                <h1 className='text-3xl font-bold'>Join Our Affiliate Program</h1>
                <p className='text-xl mt-5'>
                    Are you ready to shape the future of business with AI? Join our exclusive Affiliate Program and become part of a market-differentiating revolution! Our cutting-edge AI solution is not just a business solution; it’s an investment differentiator that empowers you to adapt and thrive in the ever-evolving AI landscape. As an affiliate partner, you’ll unlock unparalleled growth opportunities, gain access to innovative tools, and be at the forefront of transformative change. Sign up today and let’s build a smarter, AI-powered future together!
                </p>
                <h1 className='text-3xl font-bold mt-4'>Promote Our Affiliate Program</h1>
                <p className='text-xl mt-5'>
                    As an affiliate partner, you’ll have the power to promote Ask Milo and its Affiliate Program in ways that drive maximum impact and value. Here’s how you can spread the word:
                </p>
                <ol className="list-decimal pl-6 space-y-5 text-lg text-gray-300 leading-relaxed mt-5">
                    <li>
                       <b>Leverage Your Network :</b> Share the benefits of Ask Milo with your professional network, clients, and peers through direct communication, emails, or in-person meetings. 
                    </li>
                    <li>
                      <b>Social Media Outreach :</b> Post engaging content about Ask Milo on your social media platforms, showcasing its potential to revolutionize businesses and investments. Use our ready-made promotional materials or create your own to amplify reach. 
                    </li>
                    <li>
                       <b>Content Creation :</b> Write blogs, articles, or reviews about Ask Milo’s innovative features and the affiliate opportunity, and share them on relevant platforms.
                    </li>
                    <li>
                       <b>Host Webinars or Events :</b> Organize webinars or small events to demonstrate the solution’s capabilities and the advantages of becoming an affiliate.
                    </li>
                    <li>
                        <b>Partner with Communities :</b> Collaborate with online communities, forums, or groups interested in AI and business innovation to introduce the Program.
                    </li>
                </ol>
                <p className='text-xl mt-5'>
                    By joining us, you not only earn by promoting a game-changing solution but also help others harness the power of AI for their success. Together, we can redefine the possibilities!
                </p>
                <h1 className='text-3xl font-bold mt-4'>Earn more with Our Affiliate Program</h1>
                <p className='text-xl mt-3'>
                    Discover <b>Ask Milo</b>, a revolutionary AI-powered solution designed to transform businesses and unlock unparalleled growth opportunities. By joining our Affiliate Program, you can earn more while helping organizations embrace the future of AI. With competitive commissions, exclusive resources, and personalized support, promoting <b>Ask Milo</b> has never been easier. Don’t just keep up with the AI revolution—lead it. Sign up today and start earning with a solution that delivers real value to businesses worldwide!
                </p>
            </div>
        </div>

          <div className="flex flex-col md:flex-row items-center justify-between gap-10 mt-25">

            <div className="w-full md:w-1/2">
            <h2 className="text-4xl font-bold mb-4">
                Why choose our affiliate program?
            </h2>

            <p className="text-gray-300 text-2xl">
                Discover Ask Milo, a revolutionary AI-powered solution designed to transform businesses and unlock unparalleled growth opportunities. By joining our Affiliate Programe, you can earn more while helping organizations embrace the future of AI. With competitive commissions, exclusive resources, and personalized support, promoting Ask Milo has never been easier. Don’t just keep up with the AI revolution—lead it. Sign up today and start earning with a solution that delivers real value to businesses worldwide!
            </p>

            <button
                className="text-white rounded-xl px-8 py-2 mt-7 cursor-pointer btn"
                onClick={() => navigate('/signup')}
            >
                Affiliate Signup
            </button>
            <button
                className="text-white rounded-xl px-8 py-2 mt-7 cursor-pointer btn ml-8"
                onClick={() => navigate('/login')}
            >
                Affiliate Login
            </button>
            </div>

            <div className="w-full md:w-1/2 flex justify-center">
            <img
                src={affiliate}
                alt="home"
                className="w-full max-w-[280] md:max-w-[450px] h-auto object-contain"
            />
            </div>
        </div>    
    </div>
  )
}

export default Affilate