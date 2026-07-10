import { createClientServer } from "utils/supabase/server";
import { ApplicationService } from "services/ApplicationService";
import { ApplicationCard } from "./ApplicationCard";
import { Container } from "./Container";

export async function ApplicationsList() {
  const supabase = await createClientServer();

  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (!user || error) {
    return <div>Пожалуйста, войдите в систему, чтобы увидеть заявки.</div>;
  }

  const userId = user.id;

  const { data, error: applicationsError } =
    await ApplicationService.getApplications(supabase, userId);

  if (applicationsError) {
    return <div>Ошибка при загрузке заявок.</div>;
  }

  return (
    <Container className="max-w-[1050px]">
      <div>
        <h2>Ваши заявки</h2>
        {data && data.length > 0 ? (
          <ul className="flex flex-col gap-5">
            {data.map((app) => (
              <ApplicationCard key={app.id} application={app} />
            ))}
          </ul>
        ) : (
          <p>У вас пока нет заявок.</p>
        )}
      </div>
    </Container>
  );
}
