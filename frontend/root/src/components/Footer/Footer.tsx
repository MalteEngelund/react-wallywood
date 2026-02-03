import style from './Footer.module.scss'
import pinterestIcon from '../../assets/svg/pinterest-svgrepo-com.svg'
import instagramIcon from '../../assets/svg/instagram-svgrepo-com.svg'
import facebookIcon from '../../assets/svg/facebook-svgrepo-com.svg'
import twitterIcon from '../../assets/svg/twitter-rounded-svgrepo-com.svg'

export function Footer() {

  return(
    <footer className={style.footer}>
      <div>
        <ul>
          <h3>WALLYWOOD</h3>
          <li>Øster Uttrupvej</li>
          <li>9000 Aalborg</li>
        </ul>
        <ul>
          <li>12345678</li>
          <li><a href="mailto:info@plakatshoppen.dk">MAIL: info@plakatshoppen.dk</a></li>
          <li><a href="tel:+4598123456">MOBIL: +45 9812 3456</a></li>
        </ul>
      </div>
      <div>
        <a href="#"><img src={pinterestIcon} alt="pinterestIcon" className={style.footerIcon}/></a>
        <a href="#"><img src={instagramIcon} alt="instagramIcon" className={style.footerIcon} /></a>
        <a href="#"><img src={facebookIcon} alt="facebookIcon" className={style.footerIcon} /></a>
        <a href="#"><img src={twitterIcon} alt="twitterIcon" className={style.footerIcon} /></a>
      </div>
    </footer>
  )

}