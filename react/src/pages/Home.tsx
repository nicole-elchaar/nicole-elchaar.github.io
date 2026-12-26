import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import Layout from '../components/Layout';

declare global {
  interface Window {
    Typed?: new (el: Element, options: Record<string, unknown>) => { destroy: () => void };
    AOS?: { init: (options?: Record<string, unknown>) => void; refreshHard: () => void };
  }
}

const Home = () => {
  useEffect(() => {
    // 1. Initialize Typed.js on the hero typing span
    let typedInstance: { destroy: () => void } | null = null;
    const typedEl = document.querySelector('.typed');
    if (typedEl && window.Typed) {
      document.querySelectorAll('.typed-cursor').forEach((c) => c.remove());
      const itemsAttr = typedEl.getAttribute('data-typed-items') || '';
      const strings = itemsAttr.split(',').map((s) => s.trim()).filter(Boolean);
      if (strings.length > 0) {
        typedEl.textContent = '';
        typedInstance = new window.Typed(typedEl, {
          strings,
          loop: true,
          typeSpeed: 100,
          backSpeed: 50,
          backDelay: 2000,
        });
      }
    }

    // 2. Keep proficiency bars at 0% until scrolled into view, then animate to target level
    const progressBars = document.querySelectorAll<HTMLElement>('.progress .progress-bar');
    progressBars.forEach((bar) => {
      bar.style.width = '0%';
      bar.style.transition = 'width 1s ease-in-out';
    });

    const skillsSection = document.querySelector('.skills-content');
    let skillsObserver: IntersectionObserver | null = null;
    if (skillsSection) {
      skillsObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              progressBars.forEach((bar) => {
                const val = bar.getAttribute('aria-valuenow');
                if (val) {
                  bar.style.width = `${val}%`;
                }
              });
              skillsObserver?.disconnect();
            }
          });
        },
        { threshold: 0.25 }
      );
      skillsObserver.observe(skillsSection);
    }

    // 3. Refresh AOS animations if loaded
    if (window.AOS) {
      window.AOS.init({ duration: 500, offset: 60, easing: 'ease-out', once: true });
      window.AOS.refreshHard();
    }

    return () => {
      if (typedInstance) {
        typedInstance.destroy();
      }
    };
  }, []);

  return (
    <Layout>
<i className="bi bi-list mobile-nav-toggle d-xl-none"></i>



<section className="d-flex flex-column justify-content-center" id="hero">
<div className="container" data-aos="zoom-in" data-aos-delay="100">
<h1>Hi, my name is Nicole ElChaar</h1>
<p style={{ whiteSpace: "nowrap" }}>I\'m <span className="typed" data-typed-items="a software engineer, solving problems at Lazarus AI"></span>
</p>
<div className="social-links">
<a aria-label="Link to Nicole ElChaar's Github" className="github" href="https://github.com/nicole-elchaar" rel="noopener noreferrer" target="_blank"><i className="bx bxl-github"></i></a>
<a aria-label="Link to Nicole ElChaar's Linkedin" className="linkedin" href="https://www.linkedin.com/in/nicole-elchaar/" rel="noopener noreferrer" target="_blank"><i className="bx bxl-linkedin"></i></a>
<a aria-label="Link to Nicole ElChaar's Resume (PDF)" className="resume" href="assets/resume.pdf" rel="noopener noreferrer" target="_blank"><i className="bx bxs-file-pdf"></i></a>
</div>
</div>
</section>

<main id="main">

<section className="about" id="about">
<div className="container" data-aos="fade-up">
<div className="section-title">
<h2>About</h2>
</div>
<div className="row">
<div className="col-lg-4">
<img alt="Professional headshot" className="img-fluid" src="assets/img/profile-img.jpg"/>
</div>
<div className="col-lg-8 pt-4 pt-lg-0 content">
<h3>Hi there 👋</h3>
<p>
                My name is Nicole ElChaar, and I'm a software engineer. I'm
                passionate about communication, learning, and efficiency,
                striving to achieve more with less. My career interests include
                vision systems, explainable AI, and high-performance
                architecture.
              </p>
<p>
                Outside of work, I'm usually cooking a good meal, getting
                outside, or volunteering with animals 😊
              </p>
<p>
                If you're interested in connecting or know any opportunities
                that might be a good fit, don't hesitate to
                <a aria-label="Link to Nicole ElChaar's Email" href="mailto:njelchaar@gmail.com?subject=Interested in Connecting!">reach out</a>! I'm always excited to meet new people and explore what's out
                there.
              </p>
</div>
</div>
</div>
</section>


<section className="resume" id="resume">
<div className="container" data-aos="fade-up">
<div className="section-title">
<h2>Resume</h2>
<a aria-label="Link to Nicole ElChaar's Resume (PDF)" href="assets/resume.pdf" rel="noopener noreferrer" target="_blank">View PDF</a>
</div>
<div className="row">
<div className="col-lg-6">
<h3 className="resume-title">Summary</h3>
<div className="resume-item pb-0">
<h4>Nicole ElChaar</h4>
<ul>
<li>
<i className="bi bi-chevron-right"></i>
<strong>Hometown(s):</strong>
<ul>
<li>Parkersburg, WV</li>
<li>Charlotte, NC</li>
</ul>
</li>
<li>
<i className="bi bi-chevron-right"></i>
<strong>Contact Information:</strong>
<ul>
<li>
                        Phone:
                        <a aria-label="Link to Nicole ElChaar Phone" href="tel:1-650-241-0270">+1 (650)
                          241-0270</a>
</li>
<li>
                        Email:
                        <a aria-label="Link to Nicole ElChaar's Email" href="mailto:njelchaar@gmail.com">njelchaar@gmail.com</a>
</li>
</ul>
</li>
</ul>
</div>
<h3 className="resume-title">Education</h3>
<div className="resume-item">
<h4>Master of Science | Computer Science</h4>
<h5>August 2022 - May 2023</h5>
<p><em>Lehigh University | Bethlehem, PA</em></p>
<p>GPA: 4.00/4.00</p>
<p>
                  I received a full academic scholarship under the President's
                  Scholar Program to complete my Master's where I focused on
                  high-performance systems, machine learning, and computer
                  vision.
                  
</p>

</div>
<div className="resume-item">
<h4>Bachelor of Science | Computer Science</h4>
<h4>Bachelor of Science | IBE - Finance</h4>
<h4>Minor in Data Science</h4>
<h5>August 2018 - May 2022</h5>
<p><em>Lehigh University | Bethlehem, PA</em></p>
<p>
                  GPA: 3.85/4.00    Major GPA: 3.96/4.00
                </p>
<p>
                  Through Lehigh's Integrated Business and Engineering (IBE)
                  Honors Program, I double-majored in Computer Science and
                  Finance, minoring in Data Science.
                </p>
<p>
                  I was awarded the 2022 CSE Systems Award, given to one
                  graduating senior for excellence in parallel, concurrent, and
                  distributed computing.
                </p>
<p>
                  Below, you can see a breakdown of my curriculum by discipline.
                  Dually credited courses were required under both of my majors.
                </p>
<a aria-label="Link to undergraduate curriculum Sankey diagram popup" className="generic-lightbox" href="assets\img\sankey-img-opaque-undergrad.svg" title="Undergraduate Curriculum">
<img alt="Sankey diagram of undergraduate curriculum by discipline and requirement" className="img-fluid" src="assets\img\sankey-img-undergrad.svg"/>
</a>
</div>
</div>
<div className="col-lg-6">
<h3 className="resume-title">Professional Experience</h3>
<div className="resume-item">
<h4>Software Engineer & Technical Lead</h4>
<h5>January 2024 - Present</h5>
<p><em>Lazarus AI | Boston, MA (Remote)</em></p>
<ul>
<li>
<i className="bi bi-chevron-right"></i>
                    Leading development of full-stack applications to connect
                    customers with foundation models (Python)
                  </li>
</ul>
</div>
<div className="resume-item">
<h4>Software Engineer II</h4>
<h5>July 2023 - January 2024</h5>
<p><em>Boeing | Space Coast, FL</em></p>
<ul>
<li>
<i className="bi bi-chevron-right"></i>
                    Developed apps and displays for the Space Launch System of
                    NASA's Moon to Mars mission (C++, Python)
                  </li>
</ul>
</div>
<div className="resume-item">
<h4>Software Engineer Consultant</h4>
<h5>December 2020 - June 2024</h5>
<p><em>JCSI Corporate Staffing | Grafton, MA (Remote)</em></p>
<ul>
<li>
<i className="bi bi-chevron-right"></i>
                    Overhauled client reporting, reducing weekly workload by ~2
                    hours, a 92% reduction (Python, T-SQL, R)
                  </li>
<li>
<i className="bi bi-chevron-right"></i>
                    Simplified recruiter workflows with 10+ T-SQL reports to
                    monitor candidates over time
                  </li>
</ul>
</div>
<div className="resume-item">
<h4>Software Engineer Intern</h4>
<h5>May 2022 - August 2022</h5>
<p><em>Meta (Facebook) | Menlo Park, CA</em></p>
<ul>
<li>
<i className="bi bi-chevron-right"></i>
                    Increased throughput for replica catch ups by 2–4 times in
                    Meta’s largest distributed database (C++)
                  </li>
</ul>
</div>
<div className="resume-item">
<h4>Summer Software Development Analyst</h4>
<h5>June 2021 - August 2021</h5>
<p><em>Citi | New York, NY (Remote)</em></p>
</div>
<div className="resume-item">
<h4>Summer Research Analyst</h4>
<h5>May 2019 - August 2019</h5>
<p><em>Evermay Wealth Management | Arlington, VA</em></p>
</div>
</div>
</div>
</div>
</section>


<section className="skills section-bg" id="skills">
<div className="container" data-aos="fade-up">
<div className="section-title">
<h2>Technical Skills</h2>
<p>
              Though this list is not extensive, it highlights my proficiency in
              some of my favorite languages and frameworks (very subjectively)!
            </p>
</div>
<div className="row skills-content">
<div className="col-lg-6">
<div className="progress">
<span className="skill">C/C++ <i className="val">Proficient</i></span>
<div className="progress-bar-wrap">
<div aria-label="92% C/C++ proficiency" aria-valuemax={100} aria-valuemin={0} aria-valuenow={90} className="progress-bar" role="progressbar"></div>
</div>
</div>
<div className="progress">
<span className="skill">Java <i className="val">Familiar</i></span>
<div className="progress-bar-wrap">
<div aria-label="70% Java proficiency" aria-valuemax={100} aria-valuemin={0} aria-valuenow={70} className="progress-bar" role="progressbar"></div>
</div>
</div>
<div className="progress">
<span className="skill">Web Frameworks (Angular, Vue)
                  <i className="val">Familiar</i></span>
<div className="progress-bar-wrap">
<div aria-label="55% Web Frameworks (Angular, Vue) proficiency" aria-valuemax={100} aria-valuemin={0} aria-valuenow={55} className="progress-bar" role="progressbar"></div>
</div>
</div>
</div>
<div className="col-lg-6">
<div className="progress">
<span className="skill">Python <i className="val">Proficient</i></span>
<div className="progress-bar-wrap">
<div aria-label="90% Python proficiency" aria-valuemax={100} aria-valuemin={0} aria-valuenow={90} className="progress-bar" role="progressbar"></div>
</div>
</div>
<div className="progress">
<span className="skill">R <i className="val">Proficient</i></span>
<div className="progress-bar-wrap">
<div aria-label="85% R proficiency" aria-valuemax={100} aria-valuemin={0} aria-valuenow={85} className="progress-bar" role="progressbar"></div>
</div>
</div>
<div className="progress">
<span className="skill">SQL (Oracle, PostgreSQL, T-SQL)
                  <i className="val">Proficient</i></span>
<div className="progress-bar-wrap">
<div aria-label="90% SQL (Oracle, PostgreSQL, T-SQL) proficiency" aria-valuemax={100} aria-valuemin={0} aria-valuenow={90} className="progress-bar" role="progressbar"></div>
</div>
</div>
</div>
</div>
</div>
</section>


<section className="services" id="services">
<div className="container" data-aos="fade-up">
<div className="section-title">
<h2>Skills</h2>
</div>
<div className="row">
<div className="col-lg-4 col-md-6 d-flex align-items-stretch" data-aos="zoom-in" data-aos-delay="100">
<div className="icon-box iconbox-blue">
<div className="icon">
<svg height="100" viewBox="0 0 600 600" width="100" xmlns="http://www.w3.org/2000/svg">
<path d="M300,521.0016835830174C376.1290562159157,517.8887921683347,466.0731472004068,529.7835943286574,510.70327084640275,468.03025145048787C554.3714126377745,407.6079735673963,508.03601936045806,328.9844924480964,491.2728898941984,256.3432110539036C474.5976632858925,184.082847569629,479.9380746630129,96.60480741107993,416.23090153303,58.64404602377083C348.86323505073057,18.502131276798302,261.93793281208167,40.57373210992963,193.5410806939664,78.93577620505333C130.42746243093433,114.334589627462,98.30271207620316,179.96522072025542,76.75703585869454,249.04625023123273C51.97151888228291,328.5150500222984,13.704378332031375,421.85034740162234,66.52175969318436,486.19268352777647C119.04800174914682,550.1803526380478,217.28368757567262,524.383925680826,300,521.0016835830174" fill="#f5f5f5" stroke="none" stroke-width="0"></path>
</svg>
<i className="bx bxl-dribbble"></i>
</div>
<h4>Leadership</h4>
<p>
                  As chair of the
                  <a aria-label="Link to Lehigh PGC website" href="https://www.pgc-lehigh.org" rel="noopener noreferrer" target="_blank">
                    Professional Greek Coalition,
                  </a>
                  I presided over biweekly board meetings and hosted a
                  professional bootcamp, coaching ~70 new members across 4
                  organizations one-on-one.
                </p>
</div>
</div>
<div className="col-lg-4 col-md-6 d-flex align-items-stretch mt-4 mt-md-0" data-aos="zoom-in" data-aos-delay="200">
<div className="icon-box iconbox-orange">
<div className="icon">
<svg height="100" viewBox="0 0 600 600" width="100" xmlns="http://www.w3.org/2000/svg">
<path d="M300,582.0697525312426C382.5290701553225,586.8405444964366,449.9789794690241,525.3245884688669,502.5850820975895,461.55621195738473C556.606425686781,396.0723002908107,615.8543463187945,314.28637112970534,586.6730223649479,234.56875336149918C558.9533121215079,158.8439757836574,454.9685369536778,164.00468322053177,381.49747125262974,130.76875717737553C312.15926192815925,99.40240125094834,248.97055460311594,18.661163978235184,179.8680185752513,50.54337015887873C110.5421016452524,82.52863877960104,119.82277516462835,180.83849132639028,109.12597500060166,256.43424936330496C100.08760227029461,320.3096726198365,92.17705696193138,384.0621239912766,124.79988738764834,439.7174275375508C164.83382741302287,508.01625554203684,220.96474134820875,577.5009287672846,300,582.0697525312426" fill="#f5f5f5" stroke="none" stroke-width="0"></path>
</svg>
<i className="bx bx-file"></i>
</div>
<h4>Communication</h4>
<p>
                  In a head teaching assistant position, I supported 9 teaching
                  assistants and served as the main contact for ~50 students
                  each semester.
                </p>
</div>
</div>
<div className="col-lg-4 col-md-6 d-flex align-items-stretch mt-4 mt-lg-0" data-aos="zoom-in" data-aos-delay="300">
<div className="icon-box iconbox-pink">
<div className="icon">
<svg height="100" viewBox="0 0 600 600" width="100" xmlns="http://www.w3.org/2000/svg">
<path d="M300,541.5067337569781C382.14930387511276,545.0595476570109,479.8736841581634,548.3450877840088,526.4010558755058,480.5488172755941C571.5218469581645,414.80211281144784,517.5187510058486,332.0715597781072,496.52539010469104,255.14436215662573C477.37192572678356,184.95920475031193,473.57363656557914,105.61284051026155,413.0603344069578,65.22779650032875C343.27470386102294,18.654635553484475,251.2091493199835,5.337323636656869,175.0934190732945,40.62881213300186C97.87086631185822,76.43348514350839,51.98124368387456,156.15599469081315,36.44837278890362,239.84606092416172C21.716077023791087,319.22268207091537,43.775223500013084,401.1760424656574,96.891909868211,461.97329694683043C147.22146801428983,519.5804099606455,223.5754009179313,538.201503339737,300,541.5067337569781" fill="#f5f5f5" stroke="none" stroke-width="0"></path>
</svg>
<i className="bx bx-tachometer"></i>
</div>
<h4>Initiative</h4>
<p>
                  5 other students and I founded Lehigh's chapter of the
                  Computer Science Honor Society, Upsilon Pi Epsilon. We
                  fully-funded memberships for 20 students and initiated our
                  first class in the spring of 2021.
                </p>
</div>
</div>
<div className="col-lg-4 col-md-6 d-flex align-items-stretch mt-4" data-aos="zoom-in" data-aos-delay="100">
<div className="icon-box iconbox-yellow">
<div className="icon">
<svg height="100" viewBox="0 0 600 600" width="100" xmlns="http://www.w3.org/2000/svg">
<path d="M300,503.46388370962813C374.79870501325706,506.71871716319447,464.8034551963731,527.1746412648533,510.4981551193396,467.86667711651364C555.9287308511215,408.9015244558933,512.6030010748507,327.5744911775523,490.211057578863,256.5855673507754C471.097692560561,195.9906835881958,447.69079081568157,138.11976852964426,395.19560036434837,102.3242989838813C329.3053358748298,57.3949838291264,248.02791733380457,8.279543830951368,175.87071277845988,42.242879143198664C103.41431057327972,76.34704239035025,93.79494320519305,170.9812938413882,81.28167332365135,250.07896920659033C70.17666984294237,320.27484674793965,64.84698225790005,396.69656628748305,111.28512138212992,450.4950937839243C156.20124167950087,502.5303643271138,231.32542653798444,500.4755392045468,300,503.46388370962813" fill="#f5f5f5" stroke="none" stroke-width="0"></path>
</svg>
<i className="bx bx-layer"></i>
</div>
<h4>Organization</h4>
<p>
                  Serving as the treasurer of Alpha Omega Epsilon, I managed our
                  $5,000 yearly budget.
                </p>
</div>
</div>
<div className="col-lg-4 col-md-6 d-flex align-items-stretch mt-4" data-aos="zoom-in" data-aos-delay="200">
<div className="icon-box iconbox-red">
<div className="icon">
<svg height="100" viewBox="0 0 600 600" width="100" xmlns="http://www.w3.org/2000/svg">
<path d="M300,532.3542879108572C369.38199826031484,532.3153073249985,429.10787420159085,491.63046689027357,474.5244479745417,439.17860296908856C522.8885846962883,383.3225815378663,569.1668002868075,314.3205725914397,550.7432151929288,242.7694973846089C532.6665558377875,172.5657663291529,456.2379748765914,142.6223662098291,390.3689995646985,112.34683881706744C326.66090330228417,83.06452184765237,258.84405631176094,53.51806209861945,193.32584062364296,78.48882559362697C121.61183558270385,105.82097193414197,62.805066853699245,167.19869350419734,48.57481801355237,242.6138429142374C34.843463184063346,315.3850353017275,76.69343916112496,383.4422959591041,125.22947124332185,439.3748458443577C170.7312796277747,491.8107796887764,230.57421082200815,532.3932930995766,300,532.3542879108572" fill="#f5f5f5" stroke="none" stroke-width="0"></path>
</svg>
<i className="bx bx-slideshow"></i>
</div>
<h4>Empathy</h4>
<p>
                  As a resident advisor, I mentored a total of ~45 students. The
                  pandemic brought its challenges, but I was able to connect
                  with each of my residents.
                </p>
</div>
</div>
<div className="col-lg-4 col-md-6 d-flex align-items-stretch mt-4" data-aos="zoom-in" data-aos-delay="300">
<div className="icon-box iconbox-teal">
<div className="icon">
<svg height="100" viewBox="0 0 600 600" width="100" xmlns="http://www.w3.org/2000/svg">
<path d="M300,566.797414625762C385.7384707136149,576.1784315230908,478.7894351017131,552.8928747891023,531.9192734346935,484.94944893311C584.6109503024035,417.5663521118492,582.489472248146,322.67544863468447,553.9536738515405,242.03673114598146C529.1557734026468,171.96086150256528,465.24506316201064,127.66468636344209,395.9583748389544,100.7403814666027C334.2173773831606,76.7482773500951,269.4350130405921,84.62216499799875,207.1952322260088,107.2889140133804C132.92018162631612,134.33871894543012,41.79353780512637,160.00259165414826,22.644507872594943,236.69541883565114C3.319112789854554,314.0945973066697,72.72355303640163,379.243833228382,124.04198916343866,440.3218312028393C172.9286146004772,498.5055451809895,224.45579914871206,558.5317968840102,300,566.797414625762" fill="#f5f5f5" stroke="none" stroke-width="0"></path>
</svg>
<i className="bx bx-arch"></i>
</div>
<h4>Collaboration</h4>
<p>
                  Collaboration and teamwork are themes across my projects and
                  roles. Please see
                  <a aria-label="Scroll to Portfolio" href="#portfolio">below</a>
                  for more details on my projects and project teams.
                </p>
</div>
</div>
</div>
</div>
</section>




<section className="portfolio section-bg" id="portfolio">
<div className="container" data-aos="fade-up">
<div className="section-title">
<h2>Portfolio</h2>
<p>
              Hover and click each + for more details. Filter with the tabs
              below.
            </p>
</div>
<div className="row">
<div className="col-lg-12 d-flex justify-content-center" data-aos="fade-up" data-aos-delay="100">
<ul id="portfolio-filters">
<li className="filter-active" data-filter="*">All</li>
<li data-filter=".filter-highlights">Highlights</li>
<li data-filter=".filter-ml">Machine Learning</li>
<li data-filter=".filter-finance">Finance</li>
<li data-filter=".filter-team">Team</li>
<li data-filter=".filter-individual">Individual</li>

</ul>
</div>
</div>
<div className="row portfolio-container" data-aos="fade-up" data-aos-delay="200">
<div className="col-lg-4 col-md-6 portfolio-item filter-complete filter-highlights filter-team filter-ml filter-finance">
<div className="portfolio-wrap">
<img alt="Text showing ESG (emoji Earth) Performance (emoji graph): An Exploration of Socially Responsible Investing" className="img-fluid" src="assets/img/portfolio/esg.png"/>
<div className="portfolio-info">
<h4>ESG Investing Dashboard</h4>
<p>Python (Streamlit, Pandas, Plotly)</p>
<div className="portfolio-links">
<Link aria-label="Pop out to ESG Dashboard Details" className="portfolio-details-lightbox" data-gallery="portfolioGallery" data-glightbox="type: external" title="ESG Dashboard Details" to="/esg-details"><i className="bx bx-plus"></i></Link>
<a aria-label="Link to Dashboard" data-glightbox="type: external" href="https://nicole-elchaar-esg-dashboard-app-mpiwio.streamlit.app/" rel="noopener noreferrer" target="_blank" title="Dashboard"><i className="bx bx-link"></i></a>
</div>
</div>
</div>
</div>
<div className="col-lg-4 col-md-6 portfolio-item filter-complete filter-highlights filter-team filter-ml">
<div className="portfolio-wrap">
<video aria-label="Video Thumbnail of a male newscaster speaking on the left and text of Hourglass Network on the right" autoPlay={true} className="img-fluid" loop={true} muted={true} playsInline={true}>
<source src="assets/img/portfolio/alr.mp4" type="video/mp4"/>
</video>
<div className="portfolio-info">
<h4>Hourglass Network for<br/>Automated Lip Reading</h4>
<p>Python (PyTorch, OpenCV, PySpark)</p>
<div className="portfolio-links">
<Link aria-label="Pop out to Automated Lip Reading Details" className="portfolio-details-lightbox" data-gallery="portfolioGallery" data-glightbox="type: external" title="ALR Details" to="/alr-details"><i className="bx bx-plus"></i></Link>
<a aria-label="Link to Automated Lip Reading Report" data-glightbox="type: external" href="assets/alr-report.pdf" rel="noopener noreferrer" target="_blank" title="ALR Report"><i className="bx bxs-file-pdf"></i></a>
</div>
</div>
</div>
</div>
<div className="col-lg-4 col-md-6 portfolio-item filter-complete filter-highlights filter-individual filter-ml">
<div className="portfolio-wrap">
<img alt="Image showing segmented artificial iris in grayscale with the unrolled iris and extracted features" className="img-fluid" src="assets/img/portfolio/iris.png"/>
<div className="portfolio-info">
<h4>Iris Presentation Attack Detection</h4>
<p>Python (PyTorch, OpenCV)</p>
<div className="portfolio-links">
<Link aria-label="Pop out to Iris Presentation Attack Detection Details" className="portfolio-details-lightbox" data-gallery="portfolioGallery" data-glightbox="type: external" title="Iris PAD Details" to="/iris-details"><i className="bx bx-plus"></i></Link>
<a aria-label="Link to Iris Presentation Attack Detection Report" data-glightbox="type: external" href="assets/iris-report.pdf" rel="noopener noreferrer" target="_blank" title="Iris PAD Report"><i className="bx bxs-file-pdf"></i></a>
</div>
</div>
</div>
</div>
<div className="col-lg-4 col-md-6 portfolio-item filter-complete filter-highlights filter-individual filter-ml filter-finance">
<div className="portfolio-wrap">
<img alt="Thumbnail with 10-K Sentiments shown over a tinted green scatterplot with regression" className="img-fluid" src="assets/img/portfolio/10K-sentiments.png"/>
<div className="portfolio-info">
<h4>
                    10-K Insights:<br/>Sentiment Analysis and Stock Returns
                  </h4>
<p>Python (Pandas, Statsmodels, BeautifulSoup)</p>
<div className="portfolio-links">
<Link aria-label="Pop out to 10-K Sentiment Analysis Details" className="portfolio-details-lightbox" data-gallery="portfolioGallery" data-glightbox="type: external" title="10-K Sentiment Analysis Details" to="/10K-sentiments-details"><i className="bx bx-plus"></i></Link>
<a aria-label="Link to 10-K Sentiment Analysis Repository" data-glightbox="type: external" href="https://github.com/nicole-elchaar/10K-sentiments/" rel="noopener noreferrer" target="_blank" title="10-K Sentiment Analysis Repository"><i className="bx bx-link"></i></a>
</div>
</div>
</div>
</div>
<div className="col-lg-4 col-md-6 portfolio-item filter-complete filter-highlights filter-individual filter-ml filter-finance">
<div className="portfolio-wrap">
<img alt="Thumbnail with US Census Bureau on the left and Job-to-Job Flows on the right" className="img-fluid" src="assets/img/portfolio/j2j.png"/>
<div className="portfolio-info">
<h4>Market Performance from<br/>Job-to-Job Flows</h4>
<p>Python (PySpark)</p>
<div className="portfolio-links">
<Link aria-label="Pop out to Job to Job Flows Details" className="portfolio-details-lightbox" data-gallery="portfolioGallery" data-glightbox="type: external" title="J2J Details" to="/j2j-details"><i className="bx bx-plus"></i></Link>
<a aria-label="Link to Job to Job Flows Report (PDF)" data-glightbox="type: external" href="assets/j2j-report.pdf" rel="noopener noreferrer" target="_blank" title="J2J Report"><i className="bx bxs-file-pdf"></i></a>
</div>
</div>
</div>
</div>
<div className="col-lg-4 col-md-6 portfolio-item filter-complete filter-highlights filter-individual">
<div className="portfolio-wrap">
<img alt="Thumbnail of a kvstore, kvclient, and kvserver linked together" className="img-fluid" src="assets/img/portfolio/kv-store.png"/>
<div className="portfolio-info">
<h4>
                    Highly-Concurrent, Highly-Available<br/>Key-Value Store
                  </h4>
<p>C++</p>
<div className="portfolio-links">
<Link aria-label="Pop out to Concurrent Key-Value Store Details" className="portfolio-details-lightbox" data-gallery="portfolioGallery" data-glightbox="type: external" title="Concurrent Key-Value Store Details" to="/kv-store-details"><i className="bx bx-plus"></i></Link>
<a aria-label="Link to Repository" data-glightbox="type: external" href="https://github.com/nicole-elchaar/concurrent-kv-store-net" rel="noopener noreferrer" target="_blank" title="Concurrent Key-Value Store Repository"><i className="bx bx-link"></i></a>
</div>
</div>
</div>
</div>
<div className="col-lg-4 col-md-6 portfolio-item filter-complete filter-highlights filter-team">
<div className="portfolio-wrap">
<img alt="Thumbnail of a stylized BOREDLE in orange.  The O is replaced with a die" className="img-fluid" src="assets/img/portfolio/boredle.jpg"/>
<div className="portfolio-info">
<h4>Boredle</h4>
<p>Vue + Flask + PostgreSQL</p>
<div className="portfolio-links">
<Link aria-label="Pop out to Boredle Details" className="portfolio-details-lightbox" data-gallery="portfolioGallery" data-glightbox="type: external" title="Boredle Details" to="/boredle-details"><i className="bx bx-plus"></i></Link>

</div>
</div>
</div>
</div>
<div className="col-lg-4 col-md-6 portfolio-item filter-complete filter-team filter-ml">
<div className="portfolio-wrap">
<img alt="Thumbnail of KNN, Naive Bayes, CNN Classification over a brown-tinted set of ROC curves" className="img-fluid" src="assets/img/portfolio/classification.jpg"/>
<div className="portfolio-info">
<h4>MNIST Classification Evaluation</h4>
<p>Python</p>
<div className="portfolio-links">
<Link aria-label="Pop out to Classification Details" className="portfolio-details-lightbox" data-gallery="portfolioGallery" data-glightbox="type: external" title="Classification Details" to="/classification-details"><i className="bx bx-plus"></i></Link>
</div>
</div>
</div>
</div>
<div className="col-lg-4 col-md-6 portfolio-item filter-complete filter-team">
<div className="portfolio-wrap">
<img alt="Thumbnail of a screenshot of a webpage with Welcome to RateMyCourse!" className="img-fluid" src="assets/img/portfolio/ratemycourse.png"/>
<div className="portfolio-info">
<h4>RateMyCourse</h4>
<p>Vue + Typescript</p>
<div className="portfolio-links">
<Link aria-label="Pop out to RateMyCourse Details" className="portfolio-details-lightbox" data-gallery="portfolioGallery" data-glightbox="type: external" title="RateMyCourse Details" to="/ratemycourse-details"><i className="bx bx-plus"></i></Link>

</div>
</div>
</div>
</div>
<div className="col-lg-4 col-md-6 portfolio-item filter-complete filter-highlights filter-team filter-finance">
<div className="portfolio-wrap">
<img alt="Thumbnail of a list of options in Rust: create_blockchain, validate_blockchain, present_in_blockchain, or panic!" className="img-fluid" src="assets/img/portfolio/blockchain.png"/>
<div className="portfolio-info">
<h4>Building a Blockchain</h4>
<p>Rust</p>
<div className="portfolio-links">
<Link aria-label="Pop out to Blockchain Details" className="portfolio-details-lightbox" data-gallery="portfolioGallery" data-glightbox="type: external" title="Blockchain Details" to="/blockchain-details"><i className="bx bx-plus"></i></Link>
</div>
</div>
</div>
</div>
<div className="col-lg-4 col-md-6 portfolio-item filter-complete filter-team filter-ml">
<div className="portfolio-wrap">
<img alt="Thumbnail of a colorful word cloud" className="img-fluid" src="assets/img/portfolio/youtube.png"/>
<div className="portfolio-info">
<h4>Themes in Trending YouTube Titles</h4>
<p>R</p>
<div className="portfolio-links">
<Link aria-label="Pop out to Trending YouTube Themes Details" className="portfolio-details-lightbox" data-gallery="portfolioGallery" data-glightbox="type: external" title="YouTube Details" to="/youtube-details"><i className="bx bx-plus"></i></Link>
</div>
</div>
</div>
</div>
<div className="col-lg-4 col-md-6 portfolio-item filter-complete filter-team filter-finance">
<div className="portfolio-wrap">
<img alt="Thumbnail of a discussion with a loan chatbot." className="img-fluid" src="assets/img/portfolio/chatbot.png"/>
<div className="portfolio-info">
<h4>Pursuit Loan Chatbot</h4>
<p>AWS</p>
<div className="portfolio-links">
<Link aria-label="Pop out to chatbot-details Details" className="portfolio-details-lightbox" data-gallery="portfolioGallery" data-glightbox="type: external" title="Chatbot Details" to="/chatbot-details"><i className="bx bx-plus"></i></Link>
</div>
</div>
</div>
</div>
<div className="col-lg-4 col-md-6 portfolio-item filter-in-progress filter-individual filter-finance">
<div className="portfolio-wrap">
<img alt="Thumbnail of a screenshot of a budget spreadsheet with numbers blocked out" className="img-fluid" src="assets/img/portfolio/budget.png"/>
<div className="portfolio-info">
<h4>Personal Budget</h4>
<p>Google Suite</p>
<div className="portfolio-links">
<Link aria-label="Pop out to Personal Budget Details" className="portfolio-details-lightbox" data-gallery="portfolioGallery" data-glightbox="type: external" title="Personal Budget Details" to="/budget-details"><i className="bx bx-plus"></i></Link>
</div>
</div>
</div>
</div>
<div className="col-lg-4 col-md-6 portfolio-item filter-in-progress filter-individual">
<div className="portfolio-wrap">
<img alt="Thumbnail of a spreading listing TODOs." className="img-fluid" src="assets/img/portfolio/assignment.png"/>
<div className="portfolio-info">
<h4>Assignment Dashboard</h4>
<p>Google Suite</p>
<div className="portfolio-links">
<Link aria-label="Pop out to Assignment Dashboard Details" className="portfolio-details-lightbox" data-gallery="portfolioGallery" data-glightbox="type: external" title="Assignment Dashboard Details" to="/assignment-details"><i className="bx bx-plus"></i></Link>
</div>
</div>
</div>
</div>
</div>
</div>
</section>


<section className="contact" id="contact">
<div className="container" data-aos="fade-up">
<div className="section-title">
<h2>Contact</h2>
</div>
<div className="row">
<div className="col-lg-4">
<div className="info">
<div className="address">
<i className="bi bi-geo-alt"></i>
<h4>Location:</h4>
<p>San Francisco, CA</p>
</div>
</div>
</div>
<div className="col-lg-4">
<div className="info">
<div className="email">
<i className="bi bi-envelope"></i>
<h4>Email:</h4>
<p>
<a href="mailto:njelchaar@gmail.com">njelchaar@gmail.com</a>
</p>
</div>
</div>
</div>
<div className="col-lg-4">
<div className="info">
<div className="phone">
<i className="bi bi-phone"></i>
<h4>Phone:</h4>
<p>
<a href="tel:1-650-241-0270">+1 (650)
                      241-0270</a>
</p>
</div>
</div>
</div>
</div>
</div>
</section>

</main>




<a aria-label="Link to Top of Page" className="back-to-top d-flex align-items-center justify-content-center" href="#"><i className="bi bi-arrow-up-short"></i></a>
    </Layout>
  );
};

export default Home;
