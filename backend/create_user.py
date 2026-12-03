from getpass import GetPassWarning, getpass
from warnings import simplefilter

from pydantic import ValidationError

from app.database import SessionLocal
from app.schemas.user import UserCreate
from app.services.user_service import EmailAlreadyExistsError, UserService


def main() -> None:
    email = input("Email: ").strip()
    last_name = input("Фамилия: ").strip()
    first_name = input("Имя: ").strip()
    middle_name = input("Отчество (Enter, если нет): ").strip()

    simplefilter("error", GetPassWarning)
    try:
        password = getpass("Пароль (8–128 символов): ")
        password_confirmation = getpass("Повторите пароль: ")
    except GetPassWarning:
        raise SystemExit("Запустите скрипт в интерактивном терминале.") from None

    if password != password_confirmation:
        raise SystemExit("Пароли не совпадают.")

    try:
        user_data = UserCreate(
            email=email,
            first_name=first_name,
            last_name=last_name,
            middle_name=middle_name,
            password=password,
        )
    except ValidationError as exc:
        for error in exc.errors(include_input=False, include_context=False):
            (field,) = error["loc"]
            message = error["msg"]
            print(f"{field}: {message}")
        raise SystemExit(1) from None

    with SessionLocal() as db:
        try:
            user = UserService(db).create_user(user_data)
        except EmailAlreadyExistsError as exc:
            raise SystemExit(str(exc)) from None

    print(f"Пользователь создан, ID {user.id}")


if __name__ == "main":
    main()
