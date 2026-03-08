import Swal from "sweetalert2";

export function alertSuccess(title, text) {
  Swal.fire({
    icon: "success",
    title: title,
    text: text,
    confirmButtonColor: "#fffd8a"
  });
}

export function alertError(title, text) {
  Swal.fire({
    icon: "error",
    title: title,
    text: text,
    confirmButtonColor: "#fff984"
  });
}

export function alertWarning(title, text) {
  Swal.fire({
    icon: "warning",
    title: title,
    text: text,
    confirmButtonColor: "#fffd9f"
  });
}

export function alertConfirm(title, text, callback) {
  Swal.fire({
    icon: "question",
    title: title,
    text: text,
    showCancelButton: true,
    confirmButtonColor: "#fffd6f",
    cancelButtonColor: "#d33",
    confirmButtonText: "Sí",
    cancelButtonText: "Cancelar"
  }).then((result) => {
    if (result.isConfirmed) {
      callback();
    }
  });
}