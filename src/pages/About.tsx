import { useNavigate } from 'react-router-dom';

import SvgIcn from '../components/IconCompo';
import '../styles/App.scss';

export default function AboutPage() {
  const navigate = useNavigate();

  const openLink = async (url: string, title: string) => {
    navigate('/browser', { state: { url, title } });
  };

  return (
    <div className="page-container subpage">
      <div className="topbar">
        <button className="icon-btn" onClick={() => navigate(-1)}>
          <SvgIcn Name="left_arrow" />
        </button>
        <div className="title flat">About</div>
        <div style={{ width: 40 }}></div>
      </div>

      <div className="scroll-container grey">
        <div className="card-setting">
          <div className="info"></div>
          <div className="image">
            <SvgIcn Name="logo2" />
          </div>
          <div className="section-setting">About App</div>
          <div>
            This app is a simple, minimal tool focused on helping you get things done.
            <br />
            <br />
            Key features:
            <br />
            - Clean, distraction-free interface
            <br />
            - Quick task entry and completion
            <br />
            - Custom folders with icons
            <br />
            - Beautiful color themes
            <br />
            <br />
            We reimagine everyday tools with three goals:
            <br />
            - Usability: Intuitive and effortless
            <br />
            - Simplicity: Only essential features
            <br />- Beauty: Thoughtful design in every detail
          </div>
        </div>

        <div className="card-setting">
          <div className="info"></div>
          <div className="image">
            <SvgIcn Name="zilapp" />
          </div>
          <div className="section-setting">About ZILAPP</div>
          <div>
            ZILAPP is our collection of redesigned apps for everyday life. Each one is planned,
            designed, and developed entirely by designers—bringing a design-first approach to
            familiar tools.
            <br />
            <br />
            This is our first app. More beautifully designed essentials coming soon.
          </div>

          <button
            className="lined centered"
            onClick={() => openLink('https://juusando.com/blog', 'Our Apps')}
          >
            Check other apps
          </button>
        </div>

        <div className="card-setting">
          <div className="info"></div>
          <div className="image bigger">
            <SvgIcn Name="juusando" />
          </div>
          <div className="section-setting">About the Team</div>

          <div>
            We're UX/UI design experts based in Tokyo, specializing in creating digital products
            people love. <br />
            Beyond ZILAPP, we partner with startups and companies worldwide as their dedicated
            design team.
            <br />
            <br />
            From mobile apps to complete product redesigns, we bring deep expertise in user
            research, interface design, and product strategy—solving complex challenges with
            beautiful, user-centered solutions. <br />
            <br />
            Need design help? Let's talk:
          </div>

          <button
            className="lined centered"
            onClick={() => openLink('https://juusando.com/#contact', 'Contact Us')}
          >
            Contact us
          </button>
        </div>
      </div>
    </div>
  );
}
