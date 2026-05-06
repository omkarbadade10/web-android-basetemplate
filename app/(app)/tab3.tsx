import { useState } from 'react';
import { Text, View, ScrollView } from 'react-native';
import { useTheme } from '../../theme/themeContext';

import Button from '../../components/ui/Button';
import Card from '../../components/ui/Card';
import Input from '../../components/ui/Input';

export default function Tab3() {
  const theme = useTheme();

  const [text, setText] = useState('');
  const [cards, setCards] = useState<string[]>([]);

  const handleAdd = () => {
    if (!text.trim()) return;

    setCards((prev) => [...prev, text]); // add new card
    setText(''); // clear input
  };

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: theme.colors.background,
        padding: theme.spacing.md,
      }}
    >
     
      <Input
        label="Enter Text"
        value={text}
        onChangeText={setText}
        placeholder="Type something..."
      />

     
      <Button
        title="Submit"
        onPress={handleAdd}
      />

      {/* Cards List */}
      <ScrollView
        style={{ marginTop: theme.spacing.lg }}
        contentContainerStyle={{ gap: 10 }}
      >
        {cards.map((item, index) => (
          <Card key={index}>
            <Text
              style={{
                color: theme.colors.textPrimary,
                fontSize: theme.typography.body,
                fontFamily: theme.typography.fontFamily,
              }}
            >
              {item}
            </Text>
          </Card>
        ))}
      </ScrollView>
    </View>
  );
}