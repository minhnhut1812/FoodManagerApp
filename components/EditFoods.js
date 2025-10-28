import { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Modal,
  StyleSheet,
} from 'react-native';
import { Picker } from '@react-native-picker/picker';

export default function EditFoods({ visible, food, onClose, onSave }) {
  const [tenThucPham, setTenThucPham] = useState('');
  const [gia, setGia] = useState('');
  const [donVi, setDonVi] = useState('kg');
  const [danhMuc, setDanhMuc] = useState('Rau xanh');

  useEffect(() => {
    if (food) {
      setTenThucPham(food.tenThucPham || '');
      setGia(food.gia ? String(food.gia) : '');
      setDonVi(food.donVi || 'kg');
      setDanhMuc(food.danhMuc || 'Rau xanh');
    }
  }, [food]);

  const handleSave = () => {
    if (!tenThucPham || !gia) return;
    const updated = { ...food, tenThucPham, gia: Number(gia), donVi, danhMuc };
    onSave(updated);
  };

  return (
    <Modal visible={visible} transparent animationType="slide">
      <View style={styles.overlay}>
        <View style={styles.modal}>
          <Text style={styles.title}>Chỉnh sửa thực phẩm</Text>

          <Text style={styles.label}>Tên thực phẩm</Text>
          <TextInput
            style={styles.input}
            value={tenThucPham}
            onChangeText={setTenThucPham}
          />

          <Text style={styles.label}>Giá</Text>
          <TextInput
            style={styles.input}
            value={gia}
            onChangeText={setGia}
            keyboardType="numeric"
          />

          <Text style={styles.label}>Đơn vị</Text>
          <View style={styles.pickerContainer}>
            <Picker selectedValue={donVi} onValueChange={setDonVi}>
              <Picker.Item label="kg" value="kg" />
              <Picker.Item label="g" value="g" />
              <Picker.Item label="lít" value="lít" />
            </Picker>
          </View>

          <Text style={styles.label}>Danh mục</Text>
          <View style={styles.pickerContainer}>
            <Picker selectedValue={danhMuc} onValueChange={setDanhMuc}>
              <Picker.Item label="Rau xanh" value="Rau xanh" />
              <Picker.Item label="Củ quả" value="Củ quả" />
              <Picker.Item label="Thịt cá" value="Thịt cá" />
            </Picker>
          </View>

          <View style={styles.actions}>
            <TouchableOpacity style={[styles.button, styles.saveBtn]} onPress={handleSave}>
              <Text style={styles.btnText}>Lưu</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.button, styles.cancelBtn]} onPress={onClose}>
              <Text style={styles.btnText}>Hủy</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modal: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 20,
    width: '85%',
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#003D2B',
    marginBottom: 10,
  },
  label: {
    fontWeight: 'bold',
    marginTop: 8,
    marginBottom: 4,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 8,
    backgroundColor: '#fff',
  },
  pickerContainer: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    overflow: 'hidden',
    backgroundColor: '#fff',
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 16,
  },
  button: {
    flex: 1,
    padding: 10,
    borderRadius: 8,
    alignItems: 'center',
    marginHorizontal: 5,
  },
  saveBtn: {
    backgroundColor: '#00A86B',
  },
  cancelBtn: {
    backgroundColor: '#E63946',
  },
  btnText: {
    color: '#fff',
    fontWeight: 'bold',
  },
});
