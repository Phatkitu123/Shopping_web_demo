import {
  Button,
  Form,
  Image,
  Input,
  InputNumber,
  Modal,
  Popconfirm,
  Table,
  Tag,
  Upload,
} from "antd";
import { useForm } from "antd/es/form/Form";
import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";
import api from "../config/api";
import { PlusOutlined } from "@ant-design/icons";
import type { GetProp, UploadFile, UploadProps } from "antd";
import uploadFile from "../utils/uploadFile";

type FileType = Parameters<GetProp<UploadProps, "beforeUpload">>[0];
function ProductPage() {
  // ----------------------- useState upload -----------------------
  const [previewOpen, setPreviewOpen] = useState(false);
  const [previewImage, setPreviewImage] = useState("");
  const [fileList, setFileList] = useState<UploadFile[]>([]);
  //------------------------------------------------------------

  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [data, setData] = useState<any[]>([]); //mảng dữ liệu sản phẩm
  const [form] = useForm();
  const columns: any[] = [
    {
      title: "ID",
      dataIndex: "id",
      key: "id",
    },
    {
      title: "Name",
      dataIndex: "name",
      key: "name",
    },
    {
      title: "Brand",
      dataIndex: "brand",
      key: "brand",
    },
    {
      title: "Price",
      dataIndex: "price",
      key: "price",
    },
    {
      title: "Image",
      dataIndex: "imageUrl",
      key: "imageUrl",
      render: (url: string) => <Image width={100} src={url} />,
    },
    {
      title: "Available",
      dataIndex: "available",
      key: "available",
      render: (available: boolean) =>
        available ? (
          <Tag color="green">In stock</Tag>
        ) : (
          <Tag color="red">Out of stock</Tag>
        ),
    },
    {
      title: "Action",
      dataIndex: "id",
      key: "id",
      render: (id: number, record: any) => (
        <>
          <Button onClick={() => showModalEdit(record)}>Edit</Button>

          <Popconfirm
            title="Delete the task"
            description="Are you sure to delete this task?"
            onConfirm={() => handleDelete(id)}
            okText="Yes"
            cancelText="No"
          >
            <Button>Delete</Button>
          </Popconfirm>
        </>
      ),
    },
  ];

  const showModalEdit = (record) => {
    setIsOpen(true);
    form.setFieldsValue(record);
  };

  const handleDelete = async (id: number) => {
    try {
      const { data } = await api.delete(`product/${id}`);
      toast.success("Delete product successfully");
      fetchData(); //gọi lại hàm fetch data để cập nhật lại bảng
    } catch (error) {
      toast.error("Failed to delete product");
    }
  };

  //fetch data từ api
  const fetchData = async () => {
    try {
      const { data } = await api.get("product");
      toast.success("Fetch data successfully");
      setData(data.result); //gán data trả về cho biến data
    } catch (error) {
      toast.error("Failed to fetch data");
    }
  };
  useEffect(() => {
    fetchData();
  }, []);

  const handleSubmit = async (value: any) => {
    console.log(value);
    //chuyển đổi từ file qua uRL
    const url = await uploadFile(value.imageUrl.file.originFileObj);
    console.log("URL: ", url);
    //gán lại giá trị imageUrl
    value.imageUrl = url;

    try {
      if (value.id) {
        //put => update
        const { data } = await api.put(`product/${value.id}`, value);
        toast.success("Update product successfully");
      } else {
        //post => create
        const { data } = await api.post("product", value);
        toast.success("Create product successfully");
      }

      setIsOpen(false); //đóng modal
      form.resetFields(); //reset form về trạng thái ban đầu
      fetchData(); //gọi lại hàm fetch data để cập nhật lại bảng
    } catch (error) {
      toast.error("Failed to create product");
    }
  };

  //===================== ham của updload ===========================

  const getBase64 = (file: FileType): Promise<string> =>
    new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = (error) => reject(error);
    });
  const handlePreview = async (file: UploadFile) => {
    if (!file.url && !file.preview) {
      file.preview = await getBase64(file.originFileObj as FileType);
    }

    setPreviewImage(file.url || (file.preview as string));
    setPreviewOpen(true);
  };

  const handleChange: UploadProps["onChange"] = ({ fileList: newFileList }) =>
    setFileList(newFileList);

  const uploadButton = (
    <button style={{ border: 0, background: "none" }} type="button">
      <PlusOutlined />
      <div style={{ marginTop: 8 }}>Upload</div>
    </button>
  );
  //==============================================================
  const handleCancel = () => {
    setIsOpen(false);
    form.resetFields();
  };

  return (
    <div>
      <h1 className="text-2xl font-bold">Product dashboard</h1>
      <Button onClick={() => setIsOpen(true)} className="my-3">
        Create product
      </Button>
      <Table columns={columns} dataSource={data} />
      <Modal
        open={isOpen}
        onCancel={handleCancel} //khi nhấn nút đóng modal
        onOk={() => form.submit()} //khi nhấn oke thì submit form
        title="Create new product"
      >
        <Form
          form={form} // tham chiếu tới cái form ở trên
          layout="vertical"
          onFinish={handleSubmit} // khi submit form thì gọi hàm này
          initialValues={{
            name: "",
            description: "",
            brand: "",
            category: "",
            price: 0,
            imageUrl: "",
          }}
        >
          <Form.Item label="ID" name="id" hidden={true}>
            <Input placeholder="Enter product name" />
          </Form.Item>
          <Form.Item
            label="Name"
            name="name"
            rules={[{ required: true, message: "Please enter product name" }]}
          >
            <Input placeholder="Enter product name" />
          </Form.Item>

          <Form.Item label="Description" name="description">
            <Input.TextArea rows={3} placeholder="Enter product description" />
          </Form.Item>

          <Form.Item label="Brand" name="brand">
            <Input placeholder="Enter brand" />
          </Form.Item>

          <Form.Item label="Category" name="category">
            <Input placeholder="Enter category" />
          </Form.Item>

          <Form.Item
            label="Price"
            name="price"
            rules={[{ required: true, message: "Please enter price" }]}
          >
            <InputNumber
              min={0}
              style={{ width: "100%" }}
              formatter={(value) => `$ ${value}`}
            />
          </Form.Item>

          <Form.Item label="Image URL" name="imageUrl">
            <Upload
              action="https://660d2bd96ddfa2943b33731c.mockapi.io/api/upload"
              listType="picture-card"
              fileList={fileList}
              onPreview={handlePreview}
              onChange={handleChange}
            >
              {fileList.length >= 8 ? null : uploadButton}
            </Upload>
          </Form.Item>
        </Form>
      </Modal>

      {previewImage && (
        <Image
          wrapperStyle={{ display: "none" }}
          preview={{
            visible: previewOpen,
            onVisibleChange: (visible) => setPreviewOpen(visible),
            afterOpenChange: (visible) => !visible && setPreviewImage(""),
          }}
          src={previewImage}
        />
      )}
    </div>
  );
}

export default ProductPage;
