import { Box } from '@mui/material'
import Line from '../assets/line.png'
import home from '../assets/home.png'
import OurSolution from './OurSolution'
import HowItWorks from './HowItWorks'
import { useNavigate } from 'react-router-dom'

const Home = () => {
  const navigate = useNavigate();
  return (
    <Box className="w-full overflow-hidden">
      <Box className="relative w-full h-screen box">

        <img
          src={Line}
          alt="line"
          className="absolute w-full h-230"
          style={{ pointerEvents: 'none' }}
        />

        <Box className="relative h-full flex flex-col md:flex-row items-center justify-between px-6 md:px-45 gap-5">

          <Box className="w-full md:w-1/2 flex flex-col items-start justify-center">
            <span className="h1 mt-55">
              Welcome To Ask <br />
              <p className="h1">Milo</p>
            </span>

            <p className="mt-4 text">
              The most comprehensive generative AI consulting <br />
              solution in the market. We have leveraged the world's <br />
              best consulting solutions and developed an extensive <br />
              list of curated AI prompts to rapidly and inexpensively <br />
              create and drive your strategy and daily operations - <br />
              every single day.
            </p>

            <button className="text-white rounded-xl px-8 py-3 mt-6 cursor-pointer btn z-20"
              onClick={()=>navigate('/signup')}>
              Get Started Today
            </button>

          </Box>

          <Box className="w-full md:w-1/2 flex justify-center items-center">
            <img
              src={home}
              alt="home"
              className="w-full max-w-[280px] md:max-w-[450px] mt-30 h-auto object-contain"
            />

          </Box>

        </Box>
      </Box>

      <OurSolution />

      <HowItWorks  />

    </Box>
  )
}

export default Home