import { useNavigate } from 'react-router-dom';

import SvgIcn from '../components/IconCompo';
import '../styles/app.scss';

export default function RoadmapPage() {
  const navigate = useNavigate();

  return (
    <div className="page-container subpage">
      <div className="topbar">
        <button className="icon-btn" onClick={() => navigate(-1)}>
          <SvgIcn Name="left_arrow" />
        </button>
        <div className="title flat">Roadmap</div>
        <div style={{ width: 40 }}></div>
      </div>

      <div className="scroll-container grey">
        <div className="card-setting">
          <div className="info"></div>
          <div className="section-setting">Roadmap & Your Benefits</div>
          <div>
            <strong>Congratulations! You're an early adopter.</strong>
            <br />
            By downloading and using this app during Phase 1, you've unlocked lifetime free
            access—forever. <br />
            This means you'll enjoy all current and future features completely free, with no
            subscription fees, ever. <br />
            You're locked in for life!
            <br />
            <br />
            <strong>What's live now (Phase 1):</strong>
            <br />
            - Clean, minimal task management
            <br />
            - Custom folders with icons
            <br />
            - Beautiful color themes
            <br />
            - Offline-first, fast performance
            <br />
            <br />
            <strong>Coming in upcoming phases:</strong>
            <br />
            - Cloud sync across devices
            <br />
            - Smart reminders & notifications
            <br />
            - Home screen widgets
            <br />
            - Recurring tasks
            <br />
            - Collaboration & shared lists
            <br />
            <br />
            When premium features launch, this app <br />
            will become a paid app with subscription options for new users. <br />
            But you? You're set for life—all features, all updates, completely free.
          </div>
        </div>

        <div className="card-setting">
          <div className="section-setting">Share the love</div>
          Tell your friends to download now! <br />
          Anyone who joins during Phase 1 gets the same lifetime free access. <br />
          Help them lock in before we go paid! <br />
          <br />
        </div>
      </div>
    </div>
  );
}
