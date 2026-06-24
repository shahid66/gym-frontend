"use client";

import { useState } from "react";
import { createClass } from "@/services/class.service";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";

export default function AddClassForm() {
  const router = useRouter();

  const [formData, setFormData] =
    useState({
      className: "",
      image: "",
      category: "",
      difficultyLevel: "",
      duration: "",
      scheduleDays: [],
      scheduleTime: "",
      price: "",
      description: "",
    });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]:
        e.target.value,
    });
  };

  const handleSubmit = async (
    e
  ) => {
    e.preventDefault();

    try {
console.log(formData);
      const payload = {
        ...formData,
        price: Number(
          formData.price
        ),
      };

      await createClass(
        payload
      );

      toast.success(
        "Class Created Successfully"
      );

      router.push(
        "/dashboard/admin/classes"
      );

    } catch (error) {

      console.log(error);

      toast.error(
        "Failed To Create Class"
      );

    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-5"
    >
      <div>
        <label>
          Class Name
        </label>

        <input
          type="text"
          name="className"
          value={
            formData.className
          }
          onChange={
            handleChange
          }
          className="w-full border p-3 rounded"
          required
        />
      </div>

      <div>
        <label>
          Image URL
        </label>

        <input
          type="text"
          name="image"
          value={
            formData.image
          }
          onChange={
            handleChange
          }
          className="w-full border p-3 rounded"
          required
        />
      </div>

      <div>
        <label>
          Category
        </label>

        <select
          name="category"
          value={
            formData.category
          }
          onChange={
            handleChange
          }
          className="w-full border p-3 rounded"
          required
        >
          <option value="">
            Select Category
          </option>

          <option value="Yoga">
            Yoga
          </option>

          <option value="Cardio">
            Cardio
          </option>

          <option value="Strength Training">
            Strength Training
          </option>

          <option value="CrossFit">
            CrossFit
          </option>

          <option value="Zumba">
            Zumba
          </option>
        </select>
      </div>

      <div>
        <label>
          Difficulty Level
        </label>

        <select
          name="difficultyLevel"
          value={
            formData.difficultyLevel
          }
          onChange={
            handleChange
          }
          className="w-full border p-3 rounded"
          required
        >
          <option value="">
            Select Level
          </option>

          <option value="Beginner">
            Beginner
          </option>

          <option value="Intermediate">
            Intermediate
          </option>

          <option value="Advanced">
            Advanced
          </option>
        </select>
      </div>

      <div>
        <label>
          Duration
        </label>

        <input
          type="text"
          name="duration"
          placeholder="60 Minutes"
          value={
            formData.duration
          }
          onChange={
            handleChange
          }
          className="w-full border p-3 rounded"
          required
        />
      </div>

      <div>
        <label>
          Schedule Day
        </label>


<select
  multiple
  name="scheduleDays"
   className="w-full border p-3 rounded"
          required
  onChange={(e) => {

    const values =
      Array.from(
        e.target.selectedOptions,
        option => option.value
      );

    setFormData({
      ...formData,
      scheduleDays: values,
    });

  }}
>
          <option value="">
            Select Day
          </option>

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
      </div>

      <div>
        <label>
          Schedule Time
        </label>

        <input
          type="time"
          name="scheduleTime"
          value={
            formData.scheduleTime
          }
          onChange={
            handleChange
          }
          className="w-full border p-3 rounded"
          required
        />
      </div>

      <div>
        <label>
          Price
        </label>

        <input
          type="number"
          name="price"
          value={
            formData.price
          }
          onChange={
            handleChange
          }
          className="w-full border p-3 rounded"
          required
        />
      </div>

      <div>
        <label>
          Description
        </label>

        <textarea
          rows={5}
          name="description"
          value={
            formData.description
          }
          onChange={
            handleChange
          }
          className="w-full border p-3 rounded"
          required
        />
      </div>

      <button
        type="submit"
        className="bg-blue-600 text-white px-6 py-3 rounded"
      >
        Create Class
      </button>
    </form>
  );
}