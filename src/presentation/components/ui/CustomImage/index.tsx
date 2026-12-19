import React, { FC } from 'react';
import { StyleProp } from 'react-native';
import FastImage, { ImageStyle } from 'react-native-fast-image';

interface Props {
  icon: string;
  style: StyleProp<ImageStyle>;
}

const CustomImage: FC<Props> = ({ icon, style }) => {
  return (
    <FastImage
      source={{
        uri: icon,
        priority: 'normal',
        cache: 'immutable',
      }}
      style={style}
    />
  );
};

export default CustomImage;
