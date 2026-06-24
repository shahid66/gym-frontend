"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import toast from "react-hot-toast";

import {
  getClassById,
  updateClass,
} from "@/services/class.service";

export default function EditClassForm() {
  const { id } = useParams();

  const router = useRouter();

  const [loading, setLoading] =
    useState(true);

  const [formData, setFormData] =
    useState({
      className: "",
      image: "",
      category: "",
      difficultyLevel: "",
      duration: "",
      schedule: [],
      price: "",
      description: "",
    });

  useEffect(() => {
    const fetchClass =
      async () => {
        try {
          const res =
            await getClassById(id);

          const classData =
            res.data;

          setFormData({
            className:
              classData.className ||
              "",

            image:
              classData.image || "",

            category:
              classData.category ||
              "",

            difficultyLevel:
              classData.difficultyLevel ||
              "",

            duration:
              classData.duration ||
              "",

            schedule:
              classData.schedule || [],

            price:
              classData.price || "",

            description:
              classData.description ||
              "",
          });
        } catch (error) {
          console.log(error);

          toast.error(
            "Failed to load class"
          );
        } finally {
          setLoading(false);
        }
      };

    fetchClass();
  }, [id]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]:
        e.target.value,
    });
  };

  const handleSubmit =
    async (e) => {
      e.preventDefault();

      try {
        await updateClass(
          id,
          formData
        );

        toast.success(
          "Class Updated Successfully"
        );

        router.back();
      } catch (error) {
        console.log(error);

        toast.error(
          "Update Failed"
        );
      }
    };

  if (loading) {
    return (
      <p>Loading...</p>
    );
  }

  return (
    <div className="max-w-4xl">
      <h1 className="text-3xl font-bold mb-6">
        Edit Class
      </h1>

      <form
        onSubmit={handleSubmit}
        className="space-y-4"
      >
        <input
          type="text"
          name="className"
          value={
            formData.className
          }
          onChange={
            handleChange
          }
          placeholder="Class Name"
          className="w-full border p-3 rounded"
        />

        <input
          type="text"
          name="image"
          value={
            formData.image
          }
          onChange={
            handleChange
          }
          placeholder="Image URL"
          className="w-full border p-3 rounded"
        />

        <input
          type="text"
          name="category"
          value={
            formData.category
          }
          onChange={
            handleChange
          }
          placeholder="Category"
          className="w-full border p-3 rounded"
        />

        <input
          type="text"
          name="difficultyLevel"
          value={
            formData.difficultyLevel
          }
          onChange={
            handleChange
          }
          placeholder="Difficulty Level"
          className="w-full border p-3 rounded"
        />

        <input
          type="text"
          name="duration"
          value={
            formData.duration
          }
          onChange={
            handleChange
          }
          placeholder="Duration"
          className="w-full border p-3 rounded"
        />

        <select
  multiple
  name="schedule"
  value={formData.schedule}
  onChange={(e) => {
    const values =
      Array.from(
        e.target.selectedOptions,
        (option) =>
          option.value
      );

    setFormData({
      ...formData,
      schedule: values,
    });
  }}
  className="w-full border p-3 rounded"
>
  <option value="Saturday">
    Saturday
  </option>

  <option value="Sunday">
    Sunday
  </option>

  <option value="Monday">
    Monday
  </option>

  <option value="Tuesday">
    Tuesday
  </option>

  <option value="Wednesday">
    Wednesday
  </option>

  <option value="Thursday">
    Thursday
  </option>

  <option value="Friday">
    Friday
  </option>
</select>

        <input
          type="number"
          name="price"
          value={
            formData.price
          }
          onChange={
            handleChange
          }
          placeholder="Price"
          className="w-full border p-3 rounded"
        />

        <textarea
          name="description"
          value={
            formData.description
          }
          onChange={
            handleChange
          }
          placeholder="Description"
          rows={5}
          className="w-full border p-3 rounded"
        />

        <button
          type="submit"
          className="bg-blue-600 text-white px-6 py-3 rounded"
        >
          Update Class
        </button>
      </form>
    </div>
  );
}