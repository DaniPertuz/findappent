import React, { FC, useContext } from 'react';
import CustomImage from '../../../CustomImage';
import { getIconUrl } from '../../../../../../utils/icon-url';
import { ThemeContext } from '../../../../../theme/ThemeContext';
import { useStyles } from '../../styles';

const AddressIcon: FC = () => {
  const { inputIcon } = useStyles();
  const { currentTheme } = useContext(ThemeContext);
  return (
    <CustomImage icon={getIconUrl('mall', currentTheme, true)} style={inputIcon} />
  );
};

export default AddressIcon;
