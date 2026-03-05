import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  useColorScheme,
  View,
} from 'react-native';
import { useModal } from 'react-native-modalfy';

import { type ModalStackParamsList } from '@/app/_layout';

type InputModalProps = {
  title: string;
  placeholder: string;
  inputType?: 'text' | 'email' | 'password';
  onSubmit: (text: string) => void;
  onCancel?: () => void;
};

export default function InputModal({
  title,
  placeholder,
  inputType = 'text',
  onSubmit,
  onCancel,
}: InputModalProps) {
  const [text, setText] = useState('');
  const { closeModal } = useModal<ModalStackParamsList>();
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';

  const getKeyboardType = () => {
    switch (inputType) {
      case 'email':
        return 'email-address';
      case 'password':
        return 'default';
      default:
        return 'default';
    }
  };

  const handleSubmit = () => {
    if (text.trim()) {
      onSubmit(text);
      closeModal();
    }
  };

  const handleCancel = () => {
    onCancel?.();
    closeModal();
  };

  return (
    <View style={styles.container}>
      <View
        style={[
          styles.modal,
          {
            backgroundColor: isDark ? '#1a1a1a' : '#fff',
          },
        ]}
      >
        <Text
          style={[
            styles.title,
            {
              color: isDark ? '#fff' : '#333',
            },
          ]}
        >
          {title}
        </Text>

        <TextInput
          style={[
            styles.input,
            {
              backgroundColor: isDark ? '#2a2a2a' : '#f5f5f5',
              color: isDark ? '#fff' : '#333',
              borderColor: isDark ? '#444' : '#ddd',
            },
          ]}
          placeholder={placeholder}
          placeholderTextColor={isDark ? '#888' : '#ccc'}
          value={text}
          onChangeText={setText}
          keyboardType={getKeyboardType()}
          secureTextEntry={inputType === 'password'}
          autoFocus
        />

        <View style={styles.buttonRow}>
          <TouchableOpacity
            style={[
              styles.button,
              {
                backgroundColor: isDark ? '#333' : '#e5e5e5',
              },
            ]}
            onPress={handleCancel}
          >
            <Text
              style={[
                styles.cancelButtonText,
                {
                  color: isDark ? '#fff' : '#333',
                },
              ]}
            >
              Cancel
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.button,
              styles.submitButton,
              !text.trim() && styles.submitButtonDisabled,
            ]}
            onPress={handleSubmit}
            disabled={!text.trim()}
          >
            <Text style={styles.submitButtonText}>Submit</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  modal: {
    borderRadius: 16,
    padding: 24,
    width: '100%',
    maxWidth: 300,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 16,
    textAlign: 'center',
  },
  input: {
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    marginBottom: 24,
    fontSize: 16,
  },
  buttonRow: {
    flexDirection: 'row',
    gap: 12,
  },
  button: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cancelButtonText: {
    fontSize: 16,
    fontWeight: '600',
  },
  submitButton: {
    backgroundColor: '#007AFF',
  },
  submitButtonDisabled: {
    backgroundColor: '#ccc',
  },
  submitButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});
