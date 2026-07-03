import * as React from 'react';
import { Menu, Button } from 'react-native-paper';
import style from './style';

const DropdownMenu = () => {
  const [visible, setVisible] = React.useState(false);

  return (
    <Menu
      visible={visible}
      onDismiss={() => setVisible(false)}
      anchor={
        <Button
          mode="contained"
          onPress={() => setVisible(true)}
          style={style.container}
        >
          SharePoint
        </Button>
      }
    >
      <Menu.Item onPress={() => console.log('SharePoint')} title="SharePoint" />
      <Menu.Item onPress={() => console.log('People Assist')} title="People Assist" />
      <Menu.Item onPress={() => console.log('Community')} title="Community" />
    </Menu>
  );
};

export default DropdownMenu;
