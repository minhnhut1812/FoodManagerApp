import { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import { Picker } from '@react-native-picker/picker';
import { Ionicons } from '@expo/vector-icons';

export default function AddFoods({ onAdd }) {
  const [tenThucPham, setTenThucPham] = useState('');
  const [gia, setGia] = useState('');
  const [donVi, setDonVi] = useState('kg');
  const [danhMuc, setDanhMuc] = useState('Rau xanh');

  const handleAdd = () => {
    if (!tenThucPham || !gia) return;
    onAdd({ tenThucPham, gia: Number(gia), donVi, danhMuc });
    setTenThucPham('');
    setGia('');
  };

  return (
    <View style={styles.formWrapper}>
      <View style={styles.header}>
        <Ionicons name="add-circle" size={24} color="#00A86B" />
        <Text style={styles.headerTitle}>Form Thêm Thực phẩm</Text>
      </View>
      <Text style={styles.subText}>Thêm thực phẩm mới vào danh sách</Text>

      <View style={styles.form}>
        <Text style={styles.label}>Tên thực phẩm</Text>
        <TextInput
          style={styles.input}
          placeholder="Nhập tên thực phẩm..."
          value={tenThucPham}
          onChangeText={setTenThucPham}
        />

        <Text style={styles.label}>Giá</Text>
        <TextInput
          style={styles.input}
          placeholder="Nhập giá..."
          keyboardType="numeric"
          value={gia}
          onChangeText={setGia}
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

        <TouchableOpacity style={styles.button} onPress={handleAdd}>
          <Text style={styles.buttonText}>Thêm Thực phẩm</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  formWrapper: {
    borderWidth: 2,
    borderColor: '#00A86B',
    borderRadius: 12,
    padding: 12,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginLeft: 8,
    color: '#003D2B',
  },
  subText: {
    color: '#666',
    marginBottom: 10,
  },
  form: {
    backgroundColor: '#F8F9FA',
    borderRadius: 10,
    padding: 14,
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
  button: {
    backgroundColor: '#00A86B',
    padding: 10,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 14,
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
});
