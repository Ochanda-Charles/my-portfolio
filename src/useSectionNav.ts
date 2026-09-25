import { useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { sectionRoutes } from './sections';

/**
 * Sections live in two places: stacked together on "/", and alone on their own
 * page. A link to a section should scroll when the target is on screen already,
 * and navigate to that section's page when it is not.
 */
export function useSectionNav() {
  const navigate = useNavigate();

  return useCallback(
    (id: string) => {
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }

      if (id === 'home') {
        navigate('/');
        return;
      }

      const route = sectionRoutes.find((section) => section.id === id);
      navigate(route ? route.path : '/');
    },
    [navigate],
  );
}
