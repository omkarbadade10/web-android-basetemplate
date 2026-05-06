import React, { useState } from 'react';
import {
  ScrollView,
  Text,
  View,
  Modal,
  TextInput,
  TouchableOpacity,
} from 'react-native';

import { useTheme } from '../../theme/themeContext';
import Card from '../../components/ui/Card';

export default function Tab5() {
  const theme = useTheme();

  // 🔹 SAME DATA (no change)
  const api_res = [
    {
  "status": "success",
  "message": "Dummy data fetched successfully",
  "data": {
    "users": [
      {
        "id": 1,
        "name": "Admin User",
        "email": "admin@example.com",
        "role": "ADMIN",
        "isActive": true,
        "lastLogin": "2026-05-05T10:30:00Z"
      },
      {
        "id": 2,
        "name": "Supervisor User",
        "email": "supervisor@example.com",
        "role": "SUPERVISOR",
        "isActive": true,
        "lastLogin": "2026-05-04T14:20:00Z"
      },
      {
        "id": 3,
        "name": "Employee User",
        "email": "employee@example.com",
        "role": "EMPLOYEE",
        "isActive": false,
        "lastLogin": null
      }
    ],
    "employees": [
      {
        "id": 101,
        "employeeCode": "EMP001",
        "firstName": "John",
        "lastName": "Doe",
        "email": "john.doe@example.com",
        "phone": "+91-9876543210",
        "designation": "Frontend Developer",
        "department": "IT",
        "joiningDate": "2023-06-15",
        "status": "ACTIVE",
        "salary": {
          "basic": 50000,
          "hra": 20000,
          "allowances": 10000,
          "deductions": 5000,
          "netSalary": 75000
        },
        "address": {
          "street": "MG Road",
          "city": "Pune",
          "state": "Maharashtra",
          "zip": "411001"
        }
      },
      {
        "id": 102,
        "employeeCode": "EMP002",
        "firstName": "Jane",
        "lastName": "Smith",
        "email": "jane.smith@example.com",
        "phone": "+91-9123456780",
        "designation": "Backend Developer",
        "department": "IT",
        "joiningDate": "2022-03-10",
        "status": "INACTIVE",
        "salary": {
          "basic": 60000,
          "hra": 25000,
          "allowances": 12000,
          "deductions": 7000,
          "netSalary": 90000
        },
        "address": {
          "street": "Baner Road",
          "city": "Pune",
          "state": "Maharashtra",
          "zip": "411045"
        }
      }
    ],
    "roles": [
      {
        "id": 1,
        "roleName": "ADMIN",
        "permissions": ["CREATE", "READ", "UPDATE", "DELETE"]
      },
      {
        "id": 2,
        "roleName": "SUPERVISOR",
        "permissions": ["READ", "UPDATE"]
      },
      {
        "id": 3,
        "roleName": "EMPLOYEE",
        "permissions": ["READ"]
      }
    ],
    "meta": {
      "totalUsers": 3,
      "totalEmployees": 2,
      "timestamp": "2026-05-05T12:00:00Z"
    }
  }
},
  ];

  const [visible, setVisible] = useState(false);
  const [editData, setEditData] = useState<any>(null);

  const openPopup = (item: any) => {
    setEditData({ ...item });
    setVisible(true);
  };

  const updateField = (key: string, value: any) => {
    setEditData((prev: any) => ({
      ...prev,
      [key]: value,
    }));
  };

  const saveData = () => {
    console.log("UPDATED DATA:", editData);
    setVisible(false);
  };

  const userCards: any[] = [];
  const empCards: any[] = [];

  for (let i = 0; i < api_res.length; i++) {

    const users = api_res[i].data.users;
    const employees = api_res[i].data.employees;

    //user
    for (let j = 0; j < users.length; j++) {
      const user = users[j];

      userCards.push(
        <Card
          key={`user-${user.id}`}
          onPress={() => openPopup(user)} // ✅ CLICK
        >
          <Text>{user.name}</Text>
          <Text>{user.email}</Text>
          <Text>{user.role}</Text>
          <Text>{user.isActive ? "Active" : "Inactive"}</Text>
        </Card>
      );
    }

    //employee
    for (let k = 0; k < employees.length; k++) {
      const emp = employees[k];

      empCards.push(
        <Card
          key={`emp-${emp.id}`}
          onPress={() => openPopup(emp)} // ✅ CLICK
        >
          <Text>{emp.firstName} {emp.lastName}</Text>
          <Text>{emp.designation}</Text>
          <Text>{emp.address.city}</Text>
        </Card>
      );
    }
  }

  const renderFields = () => {
    const fields: any[] = [];

    if (!editData) return null;

    for (let key in editData) {
      if (typeof editData[key] === 'object') continue;

      fields.push(
        <View key={key} style={{ marginBottom: 10 }}>
          <Text>{key}</Text>
          <TextInput
            value={String(editData[key])}
            onChangeText={(v) => updateField(key, v)}
            style={{
              borderWidth: 1,
              padding: 8,
              marginTop: 4,
            }}
          />
        </View>
      );
    }

    if (editData.address) {
      for (let key in editData.address) {
        fields.push(
          <View key={`address-${key}`} style={{ marginBottom: 10 }}>
            <Text>address.{key}</Text>
            <TextInput
              value={String(editData.address[key])}
              onChangeText={(v) =>
                setEditData((prev: any) => ({
                  ...prev,
                  address: {
                    ...prev.address,
                    [key]: v,
                  },
                }))
              }
              style={{
                borderWidth: 1,
                padding: 8,
                marginTop: 4,
              }}
            />
          </View>
        );
      }
    }

    return fields;
  };

  return (
    <View style={{ flex: 1 }}>

      <ScrollView
        style={{ flex: 1, backgroundColor: theme.colors.background }}
        contentContainerStyle={{ padding: theme.spacing.md, gap: 16 }}
      >

        <Text style={{ fontSize: 18 }}>Users</Text>
        {userCards}

        <Text style={{ fontSize: 18 }}>Employees</Text>
        {empCards}

      </ScrollView>

      
      <Modal visible={visible} transparent animationType="slide">

        <View style={{
          flex: 1,
          justifyContent: 'center',
          backgroundColor: 'rgba(0,0,0,0.5)',
          padding: 20
        }}>

          <View style={{
            backgroundColor: 'white',
            padding: 20,
            borderRadius: 10
          }}>

            <Text style={{ fontSize: 18, marginBottom: 10 }}>
              Edit Data
            </Text>

            {/* AUTO GENERATED FORM */}
            <ScrollView style={{ maxHeight: 400 }}>
              {renderFields()}
            </ScrollView>

            {/* SAVE */}
            <TouchableOpacity
              onPress={saveData}
              style={{
                marginTop: 10,
                backgroundColor: 'green',
                padding: 12,
                borderRadius: 6
              }}
            >
              <Text style={{ color: 'white', textAlign: 'center' }}>
                Save
              </Text>
            </TouchableOpacity>

            {/* CANCEL */}
            <TouchableOpacity onPress={() => setVisible(false)}>
              <Text style={{ textAlign: 'center', marginTop: 10 }}>
                Cancel
              </Text>
            </TouchableOpacity>

          </View>
        </View>

      </Modal>

    </View>
  );
}