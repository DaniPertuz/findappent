import React, { FC, useContext } from 'react';
import { Pressable, StyleSheet } from 'react-native';
import { FastImageProps } from 'react-native-fast-image';
import { CustomImage } from '../../../ui';
import { getIconUrl } from '../../../../../utils/icon-url';
import { ThemeContext } from '../../../../theme/ThemeContext';

interface Props {
  photoUri: string;
  onPress?: () => void;
  style?: FastImageProps['style'];
}

const ProfilePicture: FC<Props> = ({ photoUri, onPress, style }) => {
  const { currentTheme } = useContext(ThemeContext);

  return (
    <Pressable onPress={onPress}>
      <CustomImage
        icon={
          photoUri.trim() !== ''
            ? photoUri
            : getIconUrl('fa_blue', currentTheme, false)
        }
        style={style || styles.mainPhoto}
      />
    </Pressable>
  );
};

const styles = StyleSheet.create({
  mainPhoto: {
    alignSelf: 'center',
    borderRadius: 32,
    height: 62,
    width: 62,
  },
});

export default ProfilePicture;
