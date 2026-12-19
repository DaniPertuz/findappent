import React, { FC, useContext, useEffect, useState } from 'react';
import { Modal } from 'react-native';
import { ModalProps } from '../../../../../interfaces/modal-props.interface';
import ModalHeader from '../../../ui/ModalHeader';
import PictureContainer from './PictureContainer';
import PicturePickerButtons from './PicturePickerButtons';
import ProfilePictureModalContainer from './ProfilePictureModalContainer';
import ModalProfilePictureContainer from './ModalProfilePictureContainer';
import { useAuthStore } from '../../../../../store';
import { getIconUrl } from '../../../../../utils/icon-url';
import { usePlaceGallery } from '../../../../hooks/usePlaceGallery';
import { ThemeContext } from '../../../../theme/ThemeContext';

const ProfilePictureModal: FC<ModalProps> = ({
  modalVisible,
  setModalVisible,
}) => {
  const [isUploaded, setIsUploaded] = useState(false);
  const user = useAuthStore(state => state.authResponse.user);
  const { currentTheme } = useContext(ThemeContext);
  const {
    loading,
    profilePicture,
    selectProfilePicture,
    takeProfilePicture,
    uploadPicture,
  } = usePlaceGallery();

  useEffect(() => {
  if (isUploaded && !loading) {
    setModalVisible!(false);
  }
}, [isUploaded, loading, setModalVisible]);

  useEffect(() => {
    if (!loading) {
      setModalVisible!(false);
    }
  }, [loading, setModalVisible]);

  const selectedImageUri = profilePicture?.assets?.[0]?.uri;

  const profileImagePath = {
    uri:
      selectedImageUri ||
      user?.photo ||
      getIconUrl('fa_blue', currentTheme, false),
  };

  return (
    <Modal
      animationType={'fade'}
      transparent={true}
      visible={modalVisible}
      onRequestClose={() => {
        setModalVisible!(!modalVisible);
      }}>
      <PictureContainer>
        <ModalHeader
          title={'Foto de perfil'}
          closeIcon={'close'}
          onPress={() => setModalVisible!(false)}
          profile
        />
        <ModalProfilePictureContainer>
          <ProfilePictureModalContainer profileImagePath={profileImagePath} />
          <PicturePickerButtons
            loading={loading}
            showUploadButton={
              profilePicture?.assets !== undefined && (!isUploaded || loading)
            }
            selectProfilePicture={selectProfilePicture}
            takeProfilePicture={takeProfilePicture}
            updatePlacePhoto={async () => {
              setIsUploaded(false);
              await uploadPicture();
              setIsUploaded(true);
            }}
          />
        </ModalProfilePictureContainer>
      </PictureContainer>
    </Modal>
  );
};

export default ProfilePictureModal;
