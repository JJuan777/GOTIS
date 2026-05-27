// src/components/common/DeleteDialog.tsx

import { Portal, Dialog, Button, Text } from "react-native-paper";

type Props = {
  visible: boolean;
  title?: string;
  description?: string;
  onCancel: () => void;
  onConfirm: () => void;
};

export function DeleteDialog({
  visible,
  title = "Eliminar",
  description = "¿Deseas eliminar este registro?",
  onCancel,
  onConfirm,
}: Props) {
  return (
    <Portal>
      <Dialog visible={visible} onDismiss={onCancel}>
        <Dialog.Title>{title}</Dialog.Title>

        <Dialog.Content>
          <Text>{description}</Text>
        </Dialog.Content>

        <Dialog.Actions>
          <Button onPress={onCancel}>
            Cancelar
          </Button>

          <Button onPress={onConfirm}>
            Eliminar
          </Button>
        </Dialog.Actions>
      </Dialog>
    </Portal>
  );
}