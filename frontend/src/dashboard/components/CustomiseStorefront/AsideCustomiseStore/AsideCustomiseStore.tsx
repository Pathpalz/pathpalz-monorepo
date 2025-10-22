import DescriptionMenuCustomiseStore from './DescriptionMenuCustomiseStore/DescriptionMenuCustomiseStore';
import HeadlineMenuCustomiseStore from './HeadlineMenuCustomiseStore/HeadlineMenuCustomiseStore';
import IndexMenuCustomiseStore from './IndexMenuCustomiseStore/IndexMenuCustomiseStore';
import { useAppSelector } from "@/store/hook";
import UploadImageCustomiseStore from './UploadImageCustomiseStore/UploadImageCustomiseStore';
import "./AsideCustomiseStore.css"
import HeroMenuCustomiseStore from './HeroMenuCustomiseStore/HeroMenuCustomiseStore';
import FooterMenuCustomiseStore from './FooterMenuCustomiseStore/FooterMenuCustomiseStore';
import HeaderMenuCustomiseStore from './HeaderMenuCustomiseStore/HeaderMenuCustomiseStore';


const AsideCustomiseStore: React.FC = () => {

	const activeMenu = useAppSelector((value) => value.customiseStore.activeMenu);

  const renderContent = () => {

    switch (activeMenu) {
      case "indexMenu":
        return <IndexMenuCustomiseStore />;
      case "headlineMenu":
        return <HeadlineMenuCustomiseStore />;
      case "descriptionMenu":
        return <DescriptionMenuCustomiseStore />;
      case "heroMenu":
        return <HeroMenuCustomiseStore />;
      case "uploadImageMenu":
        return <UploadImageCustomiseStore />;
      case "footerMenu":
        return <FooterMenuCustomiseStore />;
      case "headerMenu":
        return <HeaderMenuCustomiseStore />;
    }
    return <div>omo</div>;



  };



  return (
    <div className='asidemenucustomstore'>
      {renderContent()}
      
    </div>
  )
}

export default AsideCustomiseStore